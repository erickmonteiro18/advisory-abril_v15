// /api/sheets-sync.js
// Column mapping verified against live Google Sheets debug output
export const config = { maxDuration: 30 };

const SHEET_ID = '1AFY4M75vhZpvN6oEs-t1XyOHDxqJcyqlJGybpP_SaeU';

async function fetchSheetJSON(name) {
  const ts = Date.now();
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(name)}&_t=${ts}`;
  const res = await fetch(url, { headers: { 'Cache-Control': 'no-cache' } });
  if (!res.ok) return null;
  let text = await res.text();
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start === -1) return null;
  const data = JSON.parse(text.substring(start, end + 1));
  if (!data.table) return null;
  return data.table.rows.map(r =>
    (r.c || []).map(cell => {
      if (!cell) return null;
      return cell.v !== undefined && cell.v !== null ? cell.v : cell.f || null;
    })
  );
}

async function trySheets(names) {
  for (const name of names) {
    const rows = await fetchSheetJSON(name);
    if (rows && rows.length > 2) return { rows, name };
  }
  return { rows: null, name: null };
}

function num(v) {
  if (v === null || v === undefined || v === '') return 0;
  if (typeof v === 'number') return v;
  const n = parseFloat(String(v).replace(/[^\d.-]/g, ''));
  return isNaN(n) ? 0 : n;
}

function toDate(v) {
  if (!v) return null;
  if (typeof v === 'string' && v.startsWith('Date(')) {
    const parts = v.replace('Date(', '').replace(')', '').split(',').map(Number);
    return new Date(parts[0], parts[1], parts[2] || 1);
  }
  const d = new Date(v);
  return isNaN(d.getTime()) ? null : d;
}

function isApril2026(d) { return d && d.getFullYear() === 2026 && d.getMonth() === 3; }

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('Surrogate-Control', 'no-store');
  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    const result = { vendas: {}, leads: {}, capacity: {}, debug: {}, lastUpdated: new Date().toISOString() };

    // ═══════════════════════════════════════════════════════
    // 1. VENDAS — aba "Acompanhamento de Vendas"
    // Google Sheets rows are 0-indexed in JSON output
    // Spreadsheet row 9 = JSON row 8 (header is row 8 = JSON row 7)
    //
    // User mapping (Excel cols → 0-indexed):
    //   C (col 2) = Data
    //   J (col 9) = Captação Time Comercial     → Digital AuM
    //   L (col 11)= Quantidade Time Comercial    → Digital Clientes  
    //   K (col 10)= Captação Time Consultoria    → Prospecção AuM
    //   M (col 12)= Quantidade Time Consultoria  → Prospecção Clientes
    // ═══════════════════════════════════════════════════════
    const v = await trySheets(['Acompanhamento de Vendas', 'Acompanhamento de Vendas ']);
    result.debug.vendasSheet = v.name;
    result.debug.vendasRows = v.rows?.length || 0;
    if (v.rows) {
      // Show row 7 (header) and row 8 (first data) for debug
      if (v.rows[7]) result.debug.vendasHeader = v.rows[7].map((c,i) => `${i}:${c}`).filter(x => !x.endsWith(':null'));
      if (v.rows[8]) result.debug.vendasFirstData = v.rows[8].map((c,i) => `${i}:${c}`).slice(0, 15);

      // Data starts at row 8 (0-indexed) = spreadsheet row 9
      for (let i = 8; i < v.rows.length; i++) {
        const row = v.rows[i];
        if (!row || !row[2]) continue;
        const date = toDate(row[2]);
        if (!isApril2026(date)) continue;
        const day = date.getDate();
        if (day < 1 || day > 30) continue;

        const digitalAum = num(row[9]);    // Col J = Captação Time Comercial
        const digitalCli = Math.round(num(row[11])); // Col L = Quantidade Time Comercial
        const mgmAum = num(row[10]);       // Col K = Captação Time Consultoria
        const mgmCli = Math.round(num(row[12])); // Col M = Quantidade Time Consultoria

        result.vendas[day] = {
          aum: digitalAum + mgmAum,
          clientes: digitalCli + mgmCli,
          digitalAum, digitalCli, mgmAum, mgmCli,
        };
      }
    }

    // ═══════════════════════════════════════════════════════
    // 2. LEADS — aba "Visão de Leads"
    // The daily data section starts at spreadsheet row 38 = JSON row 37
    // But we need to find the header row first
    //
    // User mapping (Excel cols → 0-indexed):
    //   C (col 2) = Data
    //   H (col 7) = Real Aplicação
    //   I (col 8) = Real Sessão Estratégica
    //   J (col 9) = Real Sessão LM/Frios
    //   K (col 10)= Real Prospecção Consultor
    //
    // IMPORTANT: The debug showed row 36 has Date(2026,3,13) which is DATA not header
    // So the header must be earlier. Let's scan for it.
    // ═══════════════════════════════════════════════════════
    const l = await trySheets(['Visão de Leads', 'Visão de Leads ']);
    result.debug.leadsSheet = l.name;
    result.debug.leadsRows = l.rows?.length || 0;
    if (l.rows) {
      // Scan rows 25-40 to find the header with "Data" and "Real" or "Meta"
      let hdr = -1;
      for (let i = 25; i < Math.min(l.rows.length, 42); i++) {
        const row = l.rows[i];
        if (!row) continue;
        const joined = row.map(c => String(c || '')).join('|').toLowerCase();
        // Look for a row that has "data" AND "meta" together (this is a header, not data)
        if (joined.includes('data') && joined.includes('meta') && !joined.includes('date(')) {
          hdr = i;
          break;
        }
      }
      
      // If not found, try another approach: find first row where col 2 is text "Data" not a Date object
      if (hdr === -1) {
        for (let i = 25; i < Math.min(l.rows.length, 42); i++) {
          const row = l.rows[i];
          if (!row) continue;
          const col2 = row[2];
          // Header has string "Data", data rows have Date(2026,3,x)
          if (typeof col2 === 'string' && col2.toLowerCase().includes('data') && !col2.startsWith('Date(')) {
            hdr = i;
            break;
          }
        }
      }

      // If still not found, find the first April date and go one row back
      if (hdr === -1) {
        for (let i = 0; i < l.rows.length; i++) {
          const date = toDate(l.rows[i]?.[2]);
          if (date && date.getFullYear() === 2026 && date.getMonth() === 3 && date.getDate() === 1) {
            hdr = i - 1;
            break;
          }
        }
      }

      if (hdr === -1) hdr = 36; // ultimate fallback
      result.debug.leadsHeaderRow = hdr;
      result.debug.leadsHeader = l.rows[hdr]?.map((c,i) => `${i}:${c}`).filter(x => !x.endsWith(':null')) || [];
      
      const dataStart = hdr + 1;
      if (l.rows[dataStart]) result.debug.leadsFirstData = l.rows[dataStart]?.map((c,i) => `${i}:${c}`).slice(0, 12);

      for (let i = dataStart; i < l.rows.length; i++) {
        const row = l.rows[i];
        if (!row || !row[2]) continue;
        const date = toDate(row[2]);
        if (!isApril2026(date)) continue;
        const day = date.getDate();
        if (day < 1 || day > 30) continue;

        result.leads[day] = {
          aplicacao: Math.round(num(row[7])),   // Col H
          sessao: Math.round(num(row[8])),      // Col I
          leadmagnet: Math.round(num(row[9])),  // Col J
          mgm: Math.round(num(row[10])),        // Col K
        };
      }
    }

    // ═══════════════════════════════════════════════════════
    // 3. CAPACITY — aba "Capacity Closers"
    // Debug showed: row 0 = labels, row 1 = ["Capacity Total", 60, 60, ...]
    // This means the structure is transposed from what we expected
    // Row 0: col 0 = "Visão Marketing", rest = null
    // Row 1: col 0 = "Data", col 1+ = dates
    // But debug shows: capacityDates: ["0:Capacity Total", "1:60"...]
    // This means row 1 col 0 = "Capacity Total" — the rows ARE the data
    // Let's find the "Data" row first
    // ═══════════════════════════════════════════════════════
    const c = await trySheets(['Capacity Closers']);
    result.debug.capacitySheet = c.name;
    result.debug.capacityRows = c.rows?.length || 0;
    if (c.rows) {
      // Show first 3 rows for debug
      for (let r = 0; r < Math.min(c.rows.length, 8); r++) {
        result.debug[`capRow${r}`] = c.rows[r]?.map((cv,i) => `${i}:${cv}`).filter(x => !x.endsWith(':null')) || [];
      }

      // Find the "Data" row
      let dateRowIdx = -1;
      for (let r = 0; r < Math.min(c.rows.length, 5); r++) {
        const row = c.rows[r];
        if (!row) continue;
        const first = String(row[0] || '').toLowerCase();
        if (first.includes('data')) { dateRowIdx = r; break; }
      }
      
      result.debug.capacityDateRowIdx = dateRowIdx;

      if (dateRowIdx >= 0) {
        const dateRow = c.rows[dateRowIdx];
        // Find rows by label
        let capTotalRow, capNovosRow, capFupRow, pendFupRow, pendNovosRow;
        for (let r = 0; r < c.rows.length; r++) {
          const label = String(c.rows[r]?.[0] || '').toLowerCase().trim();
          if (label.includes('capacity total')) capTotalRow = r;
          if (label.includes('capacity novos') || label.includes('cap novos')) capNovosRow = r;
          if (label.includes('capacity fup') || label.includes('cap fup')) capFupRow = r;
          if (label.includes('pendentes fup') || label.includes('pend fup')) pendFupRow = r;
          if (label.includes('pendentes novos') || label.includes('pend novos')) pendNovosRow = r;
        }

        for (let col = 1; col < (dateRow?.length || 0); col++) {
          const date = toDate(dateRow[col]);
          if (!date || date.getFullYear() < 2000) continue;
          const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
          result.capacity[key] = {
            capTotal: num(c.rows[capTotalRow]?.[col]) || 60,
            capNovos: num(c.rows[capNovosRow]?.[col]) || 45,
            capFup: num(c.rows[capFupRow]?.[col]) || 15,
            reuFup: num(c.rows[pendFupRow]?.[col]),
            reuNovos: num(c.rows[pendNovosRow]?.[col]),
          };
        }
      }
    }

    const totalAum = Object.values(result.vendas).reduce((s, v) => s + v.aum, 0);
    const totalCli = Object.values(result.vendas).reduce((s, v) => s + v.clientes, 0);
    const totalLeads = Object.values(result.leads).reduce((s, v) => s + v.aplicacao + v.sessao + v.leadmagnet + v.mgm, 0);

    return res.status(200).json({
      success: true,
      summary: { vendasDays: Object.keys(result.vendas).length, leadsDays: Object.keys(result.leads).length, capDays: Object.keys(result.capacity).length, totalAum, totalCli, totalLeads },
      ...result,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message, stack: err.stack });
  }
}
