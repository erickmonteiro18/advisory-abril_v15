import { useState, useMemo, useCallback, createContext, useContext } from "react";
import { useSheetSync } from "./useSheetSync";

// ═══ SISTEMA DE PERFIS ═══
const PERFIS = {
  admin: { label:"Admin", color:"#F59E0B", icon:"👑", canEditPlanning:true, canEditSchedule:true, canEditRealized:true, canEditGantt:true },
  gestor: { label:"Gestor", color:"#3B82F6", icon:"📋", canEditPlanning:false, canEditSchedule:false, canEditRealized:true, canEditGantt:false },
  visualizador: { label:"Visualizador", color:"#94A3B8", icon:"👁️", canEditPlanning:false, canEditSchedule:false, canEditRealized:false, canEditGantt:false },
};
const AuthContext = createContext(null);
const useAuth = () => useContext(AuthContext);
const MacroContext = createContext(null);
const useMacro = () => useContext(MacroContext);

function LoginScreen({ onLogin }) {
  const [nome, setNome] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState("");
  const [mode, setMode] = useState("credentials");

  const handleDemo = () => onLogin({ id:0, nome:"Visitante", perfil:"visualizador" });

  const handleLogin = () => {
    if (!nome.trim() || !senha.trim()) { setError("Preencha usuário e senha"); return; }
    // Local demo: accept any login as the role matching the name
    const perfil = nome.toLowerCase().includes("admin") ? "admin" : nome.toLowerCase().includes("gestor") ? "gestor" : "visualizador";
    onLogin({ id:0, nome: nome.trim(), perfil });
  };

  return (
    <div style={{
      minHeight:"100vh", background:"#0F172A", display:"flex", alignItems:"center", justifyContent:"center",
      fontFamily:"'DM Sans', sans-serif", padding:20,
    }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');`}</style>
      <div style={{
        background:"#1E293B", borderRadius:20, padding:40, width:"100%", maxWidth:420,
        border:"1px solid #334155", boxShadow:"0 20px 60px rgba(0,0,0,0.4)",
      }}>
        {/* Logo */}
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ width:64, height:64, borderRadius:16, background:"linear-gradient(135deg, #3B82F6, #8B5CF6)", display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:30, marginBottom:16 }}>📊</div>
          <h1 style={{ margin:0, color:"#F8FAFC", fontSize:22, fontWeight:700 }}>Planejamento de Marketing</h1>
          <p style={{ margin:"6px 0 0", color:"#64748B", fontSize:13 }}>Abril 2026 — Faça login para continuar</p>
        </div>

        {/* Info */}
        <div style={{
          padding:"10px 14px", borderRadius:8, marginBottom:20, display:"flex", alignItems:"center", gap:8,
          background:"#3B82F611", border:"1px solid #3B82F633",
        }}>
          <div style={{ width:8, height:8, borderRadius:"50%", background:"#3B82F6" }}/>
          <span style={{ color:"#3B82F6", fontSize:11, fontFamily:"'DM Sans',sans-serif" }}>
            Demo local — no deploy com Supabase, o login autentica com banco de dados
          </span>
        </div>

        {/* Toggle */}
        <div style={{ display:"flex", gap:4, marginBottom:24, background:"#0F172A", borderRadius:10, padding:3 }}>
          {[{id:"credentials",label:"🔐 Login com Senha"},{id:"demo",label:"👁️ Visitante"}].map(m => (
            <button key={m.id} onClick={() => { setMode(m.id); setError(""); }} style={{
              flex:1, padding:"10px", borderRadius:8, border:"none", cursor:"pointer", fontSize:12,
              fontWeight:600, fontFamily:"'DM Sans',sans-serif", transition:"all 0.15s",
              background: mode===m.id ? "#334155" : "transparent",
              color: mode===m.id ? "#F8FAFC" : "#64748B",
            }}>{m.label}</button>
          ))}
        </div>

        {mode === "demo" ? (
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            <p style={{ color:"#94A3B8", fontSize:12, margin:0, textAlign:"center" }}>
              Acesso como visitante — apenas visualização, sem edição.
            </p>
            <button onClick={handleDemo} style={{
              display:"flex", alignItems:"center", gap:14, padding:"16px 18px", borderRadius:12,
              border:"1px solid #334155", background:"#0F172A", cursor:"pointer", transition:"all 0.2s",
              textAlign:"left", width:"100%",
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "#94A3B8"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "#334155"}
            >
              <span style={{ fontSize:24 }}>👁️</span>
              <div style={{ flex:1 }}>
                <div style={{ color:"#94A3B8", fontSize:15, fontWeight:700, fontFamily:"'DM Sans',sans-serif" }}>Entrar como Visitante</div>
                <div style={{ color:"#64748B", fontSize:11, marginTop:2 }}>Visualiza todos os dados, sem poder editar nada</div>
              </div>
              <svg width="16" height="16" viewBox="0 0 16 16"><path d="M6 4l4 4-4 4" stroke="#94A3B8" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>
            </button>
            <p style={{ color:"#475569", fontSize:10, margin:"8px 0 0", textAlign:"center" }}>
              Para editar dados, use "Login com Senha" com suas credenciais.
            </p>
          </div>
        ) : (
          <>
            <div style={{ marginBottom:16 }}>
              <label style={{ color:"#94A3B8", fontSize:11, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>Usuário</label>
              <input value={nome} onChange={e => setNome(e.target.value)} placeholder="Seu nome (ex: Admin, Gestor...)"
                style={{ width:"100%", marginTop:6, padding:"12px 14px", borderRadius:10, border:"1px solid #334155", background:"#0F172A", color:"#F8FAFC", fontSize:14, fontFamily:"'DM Sans',sans-serif", outline:"none" }}
                onFocus={e => e.target.style.borderColor="#3B82F6"} onBlur={e => e.target.style.borderColor="#334155"} />
            </div>
            <div style={{ marginBottom:20 }}>
              <label style={{ color:"#94A3B8", fontSize:11, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>Senha</label>
              <input type="password" value={senha} onChange={e => setSenha(e.target.value)} placeholder="••••••••"
                style={{ width:"100%", marginTop:6, padding:"12px 14px", borderRadius:10, border:"1px solid #334155", background:"#0F172A", color:"#F8FAFC", fontSize:14, fontFamily:"'DM Sans',sans-serif", outline:"none" }}
                onFocus={e => e.target.style.borderColor="#3B82F6"} onBlur={e => e.target.style.borderColor="#334155"}
                onKeyDown={e => { if(e.key==="Enter") handleLogin(); }} />
            </div>
            {error && <div style={{ color:"#EF4444", fontSize:12, marginBottom:14, textAlign:"center" }}>{error}</div>}
            <button onClick={handleLogin}
              style={{ width:"100%", padding:"14px", borderRadius:10, border:"none", background:"linear-gradient(135deg, #3B82F6, #8B5CF6)", color:"#FFF", fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>
              Entrar
            </button>
            <p style={{ color:"#475569", fontSize:10, margin:"10px 0 0", textAlign:"center" }}>
              Demo: digite "Admin", "Gestor" ou qualquer nome + qualquer senha
            </p>
          </>
        )}

        {/* Permissions legend */}
        <div style={{ marginTop:24, paddingTop:18, borderTop:"1px solid #334155" }}>
          <p style={{ color:"#475569", fontSize:10, textTransform:"uppercase", letterSpacing:1, margin:"0 0 10px", textAlign:"center" }}>Permissões por perfil</p>
          <div style={{ display:"grid", gridTemplateColumns:"auto 1fr 1fr 1fr", gap:"4px 12px", fontSize:10, color:"#94A3B8" }}>
            <div></div>
            {Object.entries(PERFIS).map(([k,p]) => <div key={k} style={{ textAlign:"center", color:p.color, fontWeight:700 }}>{p.icon} {p.label}</div>)}
            {[
              ["Planejamento / Metas", "canEditPlanning"],
              ["Cronograma / Gantt", "canEditSchedule"],
              ["Dados Realizados", "canEditRealized"],
            ].map(([label, key]) => (
              [
                <div key={label} style={{ color:"#64748B" }}>{label}</div>,
                ...Object.entries(PERFIS).map(([k,p]) => (
                  <div key={k+label} style={{ textAlign:"center", color: p[key] ? "#10B981" : "#EF4444" }}>{p[key] ? "✓" : "✗"}</div>
                ))
              ]
            )).flat()}
          </div>
        </div>
      </div>
    </div>
  );
}

const FUNNELS_DISPLAY = {
  aplicacao: { name:"Aplicação", color:"#3B82F6", colorLight:"#DBEAFE" },
  sessao: { name:"Sessão Estratégica", color:"#8B5CF6", colorLight:"#EDE9FE" },
  leadmagnet: { name:"Lead Magnet", color:"#10B981", colorLight:"#D1FAE5" },
  mgm: { name:"Prospecção Consultor", color:"#F97316", colorLight:"#FFEDD5" },
};

const CHANNEL_NAMES = { mp:"Mídias Pagas", inbound:"Inbound", social:"Social", organico:"Orgânico" };
const CHANNEL_COLORS = { mp:"#F59E0B", inbound:"#6366F1", social:"#EC4899", organico:"#14B8A6" };
const FUNNEL_KEYS = ["aplicacao","sessao","leadmagnet"];
const DIGITAL_FUNNEL_KEYS = ["aplicacao","sessao","leadmagnet"];
const CHANNEL_KEYS = ["mp","inbound","social","organico"];

function buildDefaultMacro() {
  return {
    budgetMP: 250000,
    weekDistribution: [0.35, 0.25, 0.18, 0.22],
    funnels: {
      aplicacao: {
        cpl: 250,
        channelProps: { mp:1000/1200, inbound:70/1200, social:70/1200, organico:60/1200 },
        channels: {
          mp:      { rm:0.35, rr:0.70, vendas:0.20, ticket:1200000 },
          inbound: { rm:0.35, rr:0.70, vendas:0.20, ticket:1200000 },
          social:  { rm:0.90, rr:0.70, vendas:0.20, ticket:1200000 },
          organico:{ rm:0.35, rr:0.70, vendas:0.20, ticket:1200000 },
        },
      },
      sessao: {
        cpl: 130,
        channelProps: { mp:100/1000, inbound:500/1000, social:200/1000, organico:200/1000 },
        channels: {
          mp:      { rm:0.35, rr:0.65, vendas:0.17, ticket:1200000 },
          inbound: { rm:0.35, rr:0.65, vendas:0.17, ticket:1200000 },
          social:  { rm:0.90, rr:0.65, vendas:0.17, ticket:1200000 },
          organico:{ rm:0.35, rr:0.65, vendas:0.17, ticket:1200000 },
        },
      },
      leadmagnet: {
        cpl: 80,
        channelProps: { mp:200/1050, inbound:200/1050, social:350/1050, organico:300/1050 },
        channels: {
          mp:      { rm:0.15, rr:0.60, vendas:0.10, ticket:1200000 },
          inbound: { rm:0.15, rr:0.60, vendas:0.10, ticket:1200000 },
          social:  { rm:0.15, rr:0.60, vendas:0.10, ticket:1200000 },
          organico:{ rm:0.15, rr:0.60, vendas:0.10, ticket:1200000 },
        },
      },
    },
    mgm: {
      rm: 0.50, rr: 0.70, noshow: 0.30, vendas: 0.23, ticket: 1100000,
    },
  };
}

// ═══ BACKWARDS-COMPAT: derive old FUNNELS/TICKET from macro ═══
function deriveFunnels(macro) {
  const f = {};
  FUNNEL_KEYS.forEach(fk => {
    const mf = macro.funnels[fk];
    // Weighted averages across channels
    let wRm=0, wRr=0, wVendas=0, wTicket=0;
    CHANNEL_KEYS.forEach(ch => {
      const prop = mf.channelProps[ch];
      wRm += prop * mf.channels[ch].rm;
      wRr += prop * mf.channels[ch].rr;
      wVendas += prop * mf.channels[ch].vendas;
      wTicket += prop * mf.channels[ch].ticket;
    });
    f[fk] = {
      ...FUNNELS_DISPLAY[fk],
      rates: { rm: wRm, rr: wRr, vendas: wVendas },
      channelProps: mf.channelProps,
      cpl: mf.cpl,
    };
  });
  return f;
}

function getMacroRmRate(macro, fk, ch) { return macro.funnels[fk].channels[ch].rm; }
function getMacroTicket(macro, fk, ch) { return macro.funnels[fk].channels[ch].ticket; }

function calcFunnelByChannelMacro(macro, funnelKey, totalLeads) {
  const mf = macro.funnels[funnelKey];
  let totalRm=0, totalRr=0, totalVendas=0, totalAum=0;
  const channelDetails = {};
  CHANNEL_KEYS.forEach(ch => {
    const prop = mf.channelProps[ch];
    const r = mf.channels[ch];
    const leads = totalLeads * prop;
    const rm = leads * r.rm;
    const rr = rm * r.rr;
    const vendas = rr * r.vendas;
    const aum = vendas * r.ticket;
    channelDetails[ch] = { leads, rm, rr, vendas, aum };
    totalRm += rm; totalRr += rr; totalVendas += vendas; totalAum += aum;
  });
  return { leads:totalLeads, rm:totalRm, rr:totalRr, vendas:totalVendas, aum:totalAum, channelDetails };
}

function leadsFromAumWeightedMacro(macro, funnelKey, targetAum) {
  const mf = macro.funnels[funnelKey];
  let weightedConv = 0;
  CHANNEL_KEYS.forEach(ch => {
    const prop = mf.channelProps[ch];
    const r = mf.channels[ch];
    weightedConv += prop * r.rm * r.rr * r.vendas * r.ticket;
  });
  return weightedConv > 0 ? targetAum / weightedConv : 0;
}

function defaultAumPerFunnelMacro(macro) {
  const a = calcFunnelByChannelMacro(macro, "aplicacao", 1200).aum;
  const s = calcFunnelByChannelMacro(macro, "sessao", 1000).aum;
  const l = calcFunnelByChannelMacro(macro, "leadmagnet", 1050).aum;
  const t = a + s + l;
  return { aplicacao: a/t, sessao: s/t, leadmagnet: l/t };
}

// ═══ BACKWARD-COMPAT: module-level refs synced by App ═══
let _M = buildDefaultMacro();
let FUNNELS = deriveFunnels(_M);
let TICKET_MEDIO = 1200000;
let BUDGET_MP = 250000;
let WEEK_AUM_DISTRIBUTION = [0.35, 0.25, 0.18, 0.22];
let DEFAULT_PROPORTIONS = defaultAumPerFunnelMacro(_M);

function syncMacroGlobals(macro) {
  _M = macro;
  FUNNELS = deriveFunnels(macro);
  BUDGET_MP = macro.budgetMP;
  WEEK_AUM_DISTRIBUTION = macro.weekDistribution;
  // Compute average ticket
  let totalTicket = 0, count = 0;
  FUNNEL_KEYS.forEach(fk => CHANNEL_KEYS.forEach(ch => { totalTicket += macro.funnels[fk].channels[ch].ticket; count++; }));
  TICKET_MEDIO = totalTicket / count;
  DEFAULT_PROPORTIONS = defaultAumPerFunnelMacro(macro);
}

function getRmRate(fk, ch) { return _M.funnels[fk].channels[ch].rm; }
function calcFunnelByChannel(fk, leads) { return calcFunnelByChannelMacro(_M, fk, leads); }
function leadsFromAumWeighted(fk, aum) { return leadsFromAumWeightedMacro(_M, fk, aum); }

const formatBRL = (v) => {
  if (v >= 1e9) return `R$ ${(v / 1e9).toFixed(2).replace(".", ",")} bi`;
  if (v >= 1e6) return `R$ ${(v / 1e6).toFixed(2).replace(".", ",")} mi`;
  if (v >= 1e3) return `R$ ${(v / 1e3).toFixed(1).replace(".", ",")} mil`;
  return `R$ ${v.toFixed(0)}`;
};

const formatNum = (v) => {
  if (v === 0) return "0";
  if (v < 1) return v.toFixed(2).replace(".", ",");
  return Math.round(v).toLocaleString("pt-BR");
};

const APRIL_DAYS = 30;
const WEEKS = [
  { label: "Semana 1", days: [1,2,3,4,5,6,7] },
  { label: "Semana 2", days: [8,9,10,11,12,13,14] },
  { label: "Semana 3", days: [15,16,17,18,19,20,21] },
  { label: "Semana 4", days: [22,23,24,25,26,27,28] },
  { label: "Semana 5", days: [29,30] },
];

const isWeekendDay = (d) => {
  const day = new Date(2026, 3, d).getDay();
  return day === 0 || day === 6;
};

// Weighted days: weekday=1, weekend=0.5
const WEIGHTED_DAYS_TOTAL = (() => {
  let w = 0;
  for (let d = 1; d <= APRIL_DAYS; d++) w += isWeekendDay(d) ? 0.5 : 1;
  return w;
})();

const getWeightedDaysInRange = (days) => {
  return days.reduce((acc, d) => acc + (isWeekendDay(d) ? 0.5 : 1), 0);
};

const DAY_NAMES_APR = (() => {
  const names = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
  const result = {};
  for (let d = 1; d <= 30; d++) {
    const date = new Date(2026, 3, d);
    result[d] = names[date.getDay()];
  }
  return result;
})();

function Tabs({ tabs, active, onChange, onReorder }) {
  const [dragIdx, setDragIdx] = useState(null);
  const [overIdx, setOverIdx] = useState(null);

  const handleDragStart = (e, idx) => {
    setDragIdx(idx);
    e.dataTransfer.effectAllowed = "move";
    // Needed for Firefox
    e.dataTransfer.setData("text/plain", idx);
  };

  const handleDragOver = (e, idx) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (idx !== overIdx) setOverIdx(idx);
  };

  const handleDrop = (e, idx) => {
    e.preventDefault();
    if (dragIdx !== null && dragIdx !== idx) {
      const newTabs = [...tabs];
      const [moved] = newTabs.splice(dragIdx, 1);
      newTabs.splice(idx, 0, moved);
      onReorder(newTabs);
    }
    setDragIdx(null);
    setOverIdx(null);
  };

  const handleDragEnd = () => { setDragIdx(null); setOverIdx(null); };

  return (
    <div style={{ display:"flex", gap:4, marginBottom:24, background:"#1E293B", borderRadius:12, padding:4 }}>
      {tabs.map((t, i) => (
        <button
          key={t.id}
          draggable
          onDragStart={e => handleDragStart(e, i)}
          onDragOver={e => handleDragOver(e, i)}
          onDrop={e => handleDrop(e, i)}
          onDragEnd={handleDragEnd}
          onClick={() => onChange(t.id)}
          style={{
            flex:1, padding:"12px 16px", border:"none", borderRadius:10, cursor:"grab",
            fontSize:14, fontWeight:600, fontFamily:"'DM Sans',sans-serif", transition:"all 0.15s",
            background: active===t.id ? "#334155" : "transparent",
            color: active===t.id ? "#F8FAFC" : "#94A3B8",
            opacity: dragIdx === i ? 0.4 : 1,
            transform: overIdx === i && dragIdx !== i ? "scale(1.04)" : "scale(1)",
            outline: overIdx === i && dragIdx !== i ? "2px dashed #3B82F6" : "none",
            outlineOffset: -2,
          }}
        >{t.label}</button>
      ))}
    </div>
  );
}

function FunnelCard({ funnelKey, data, funnel, channelLeads, budgetUsed }) {
  const stages = [
    { label: "Leads", value: data.leads, icon: "👥" },
    { label: "Reuniões Marcadas", value: data.rm, icon: "📅" },
    { label: "Reuniões Realizadas", value: data.rr, icon: "🤝" },
    { label: "Vendas", value: data.vendas, icon: "💰" },
    { label: "AuM", value: data.aum, icon: "🏦", isCurrency: true },
  ];

  return (
    <div style={{
      background:"#1E293B", borderRadius:16, padding:24, border:`1px solid ${funnel.color}22`,
      position:"relative", overflow:"hidden",
    }}>
      <div style={{
        position:"absolute", top:0, left:0, right:0, height:3,
        background:`linear-gradient(90deg, ${funnel.color}, ${funnel.color}88)`,
      }}/>
      <h3 style={{ color:funnel.color, fontSize:18, fontWeight:700, margin:"0 0 20px", fontFamily:"'DM Sans',sans-serif" }}>
        {funnel.name}
      </h3>

      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {stages.map((s, i) => (
          <div key={s.label} style={{ display:"flex", alignItems:"center", gap:10 }}>
            <span style={{ fontSize:16 }}>{s.icon}</span>
            <span style={{ color:"#94A3B8", fontSize:13, minWidth:140, fontFamily:"'DM Sans',sans-serif" }}>{s.label}</span>
            <div style={{ flex:1, height:1, borderBottom:"1px dashed #334155" }}/>
            <span style={{ color:"#F1F5F9", fontSize:15, fontWeight:600, fontFamily:"'JetBrains Mono',monospace" }}>
              {s.isCurrency ? formatBRL(s.value) : formatNum(s.value)}
            </span>
          </div>
        ))}
      </div>

      <div style={{ marginTop:20, paddingTop:16, borderTop:"1px solid #334155" }}>
        <p style={{ color:"#64748B", fontSize:11, textTransform:"uppercase", letterSpacing:1, margin:"0 0 10px", fontFamily:"'DM Sans',sans-serif" }}>
          Leads por Canal
        </p>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
          {Object.entries(channelLeads).map(([ch, val]) => (
            <div key={ch} style={{ display:"flex", alignItems:"center", gap:6 }}>
              <div style={{ width:8, height:8, borderRadius:2, background:CHANNEL_COLORS[ch], flexShrink:0 }}/>
              <span style={{ color:"#94A3B8", fontSize:12, fontFamily:"'DM Sans',sans-serif" }}>{CHANNEL_NAMES[ch]}</span>
              <span style={{ color:"#CBD5E1", fontSize:13, fontWeight:600, marginLeft:"auto", fontFamily:"'JetBrains Mono',monospace" }}>
                {formatNum(val)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop:12, padding:"8px 12px", background:"#0F172A", borderRadius:8, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <span style={{ color:"#F59E0B", fontSize:12, fontFamily:"'DM Sans',sans-serif" }}>💳 Custo MP</span>
        <span style={{ color:"#F59E0B", fontSize:13, fontWeight:600, fontFamily:"'JetBrains Mono',monospace" }}>
          {formatBRL(budgetUsed)} <span style={{ color:"#64748B", fontSize:11 }}>(CPL {formatBRL(funnel.cpl)})</span>
        </span>
      </div>

      <div style={{ marginTop:8, display:"flex", gap:6, flexWrap:"wrap" }}>
        <span style={{ color:"#475569", fontSize:11, fontFamily:"'DM Sans',sans-serif" }}>
          Taxas: RM {(funnel.rates.rm*100).toFixed(0)}% → RR {(funnel.rates.rr*100).toFixed(0)}% → Vendas {(funnel.rates.vendas*100).toFixed(0)}%
          {(funnelKey === "aplicacao" || funnelKey === "sessao") && (
            <span style={{ color:"#EC4899" }}> · Social RM 90%</span>
          )}
        </span>
      </div>
    </div>
  );
}

function PlanningTab({ digitalAum, setDigitalAum, mgmAum, setMgmAum, totalAum, funnelProportions, setFunnelProportions }) {
  const funnelData = useMemo(() => {
    const result = {};
    let totalBudgetUsed = 0;
    DIGITAL_FUNNEL_KEYS.forEach(key => {
      const funnel = FUNNELS[key]; if (!funnel) return;
      const funnelAum = digitalAum * funnelProportions[key];
      const leads = leadsFromAumWeighted(key, funnelAum);
      const data = calcFunnelByChannel(key, leads);
      const channelLeads = {};
      Object.entries(funnel.channelProps).forEach(([ch, prop]) => { channelLeads[ch] = leads * prop; });
      const budgetUsed = channelLeads.mp * funnel.cpl;
      totalBudgetUsed += budgetUsed;
      result[key] = { data, channelLeads, budgetUsed };
    });
    // MGM calc
    const mgmRates = _M.funnels?.mgm || { rm:0.5, rr:0.7, vendas:0.23, ticket:1100000 };
    const mgmLeads = mgmRates.ticket > 0 && mgmRates.vendas > 0 ? mgmAum / (mgmRates.vendas * mgmRates.ticket) : 0;
    const mgmVendas = mgmLeads * mgmRates.vendas;
    result.mgm = { data: { leads: mgmLeads, rm: mgmLeads * mgmRates.rm, rr: mgmLeads * mgmRates.rm * mgmRates.rr, vendas: mgmVendas, aum: mgmVendas * mgmRates.ticket } };
    result.totalBudgetUsed = totalBudgetUsed;
    return result;
  }, [digitalAum, mgmAum, funnelProportions]);

  const digitalLeads = DIGITAL_FUNNEL_KEYS.reduce((acc, k) => acc + (funnelData[k]?.data?.leads || 0), 0);
  const digitalVendas = DIGITAL_FUNNEL_KEYS.reduce((acc, k) => acc + (funnelData[k]?.data?.vendas || 0), 0);
  const totalLeads = digitalLeads + (funnelData.mgm?.data?.leads || 0);
  const totalVendas = digitalVendas + (funnelData.mgm?.data?.vendas || 0);
  const budgetPercent = (funnelData.totalBudgetUsed / BUDGET_MP) * 100;
  const overBudget = funnelData.totalBudgetUsed > BUDGET_MP;

  return (
    <div>
      {/* AuM Inputs: Digital + Prospecção */}
      <div style={{
        background:"linear-gradient(135deg, #1E293B 0%, #0F172A 100%)", borderRadius:16, padding:28,
        marginBottom:24, border:"1px solid #334155",
      }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:20 }}>
          {/* Digital */}
          <div style={{ padding:16, background:"#0F172A", borderRadius:12, border:"1px solid #334155" }}>
            <label style={{ color:"#3B82F6", fontSize:11, textTransform:"uppercase", letterSpacing:1, fontWeight:700 }}>🎯 Meta AuM — Digital</label>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:8 }}>
              <span style={{ color:"#64748B", fontSize:16 }}>R$</span>
              <input type="text" value={digitalAum.toLocaleString("pt-BR")}
                onChange={e => { const raw = e.target.value.replace(/\D/g, ""); setDigitalAum(Number(raw) || 0); }}
                style={{ flex:1, background:"#1E293B", border:"2px solid #334155", borderRadius:10, padding:"12px 14px",
                  color:"#F8FAFC", fontSize:20, fontWeight:700, fontFamily:"'JetBrains Mono',monospace", outline:"none" }}
                onFocus={e => e.target.style.borderColor="#3B82F6"} onBlur={e => e.target.style.borderColor="#334155"} />
            </div>
            <div style={{ marginTop:8, display:"flex", gap:16 }}>
              <span style={{ color:"#64748B", fontSize:10 }}>Leads: <strong style={{ color:"#3B82F6" }}>{formatNum(digitalLeads)}</strong></span>
              <span style={{ color:"#64748B", fontSize:10 }}>Vendas: <strong style={{ color:"#10B981" }}>{formatNum(digitalVendas)}</strong></span>
            </div>
          </div>
          {/* MGM */}
          <div style={{ padding:16, background:"#0F172A", borderRadius:12, border:"1px solid #F9731633" }}>
            <label style={{ color:"#F97316", fontSize:11, textTransform:"uppercase", letterSpacing:1, fontWeight:700 }}>🤝 Meta AuM — Prospecção Consultor</label>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:8 }}>
              <span style={{ color:"#64748B", fontSize:16 }}>R$</span>
              <input type="text" value={mgmAum.toLocaleString("pt-BR")}
                onChange={e => { const raw = e.target.value.replace(/\D/g, ""); setMgmAum(Number(raw) || 0); }}
                style={{ flex:1, background:"#1E293B", border:"2px solid #334155", borderRadius:10, padding:"12px 14px",
                  color:"#F8FAFC", fontSize:20, fontWeight:700, fontFamily:"'JetBrains Mono',monospace", outline:"none" }}
                onFocus={e => e.target.style.borderColor="#F97316"} onBlur={e => e.target.style.borderColor="#334155"} />
            </div>
            <div style={{ marginTop:8, display:"flex", gap:16 }}>
              <span style={{ color:"#64748B", fontSize:10 }}>Leads: <strong style={{ color:"#F97316" }}>{formatNum(funnelData.mgm?.data?.leads || 0)}</strong></span>
              <span style={{ color:"#64748B", fontSize:10 }}>Vendas: <strong style={{ color:"#10B981" }}>{formatNum(funnelData.mgm?.data?.vendas || 0)}</strong></span>
            </div>
          </div>
        </div>
        {/* Total summary */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 16px", background:"#334155", borderRadius:10 }}>
          <span style={{ color:"#94A3B8", fontSize:12, fontWeight:600 }}>Total Geral (Digital + Prospecção)</span>
          <div style={{ display:"flex", gap:20 }}>
            {[
              { label:"AuM Total", value: formatBRL(totalAum), color:"#F59E0B" },
              { label:"Leads Totais", value: formatNum(totalLeads), color:"#3B82F6" },
              { label:"Vendas Totais", value: formatNum(totalVendas), color:"#10B981" },
            ].map(m => (
              <div key={m.label} style={{ textAlign:"center" }}>
                <div style={{ color:"#64748B", fontSize:9, textTransform:"uppercase", letterSpacing:1 }}>{m.label}</div>
                <div style={{ color:m.color, fontSize:16, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{m.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Budget Bar */}
        <div style={{ marginTop:20 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
            <span style={{ color:"#94A3B8", fontSize:12, fontFamily:"'DM Sans',sans-serif" }}>
              Orçamento Mídias Pagas: {formatBRL(funnelData.totalBudgetUsed)} / {formatBRL(BUDGET_MP)}
            </span>
            <span style={{
              color: overBudget ? "#EF4444" : "#10B981",
              fontSize:13, fontWeight:700, fontFamily:"'JetBrains Mono',monospace",
            }}>
              {budgetPercent.toFixed(1)}% {overBudget ? "⚠️ ACIMA" : "✓"}
            </span>
          </div>
          <div style={{ height:8, background:"#0F172A", borderRadius:4, overflow:"hidden" }}>
            <div style={{
              height:"100%", borderRadius:4, transition:"width 0.4s",
              width:`${Math.min(budgetPercent, 100)}%`,
              background: overBudget
                ? "linear-gradient(90deg, #EF4444, #DC2626)"
                : "linear-gradient(90deg, #10B981, #059669)",
            }}/>
          </div>
        </div>
      </div>

      {/* Funnel Proportions */}
      <div style={{
        background:"#1E293B", borderRadius:12, padding:16, marginBottom:24,
        display:"flex", gap:16, alignItems:"center", flexWrap:"wrap",
      }}>
        <span style={{ color:"#64748B", fontSize:12, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>
          Distribuição de AuM por Funil:
        </span>
        {Object.entries(FUNNELS).map(([key, funnel]) => (
          <div key={key} style={{ display:"flex", alignItems:"center", gap:6 }}>
            <div style={{ width:8, height:8, borderRadius:2, background:funnel.color }}/>
            <span style={{ color:"#CBD5E1", fontSize:13, fontFamily:"'DM Sans',sans-serif" }}>{funnel.name}</span>
            <input
              type="number"
              min={0}
              max={100}
              value={Math.round(funnelProportions[key] * 100)}
              onChange={e => {
                const val = Math.max(0, Math.min(100, Number(e.target.value)));
                const others = Object.keys(FUNNELS).filter(k => k !== key);
                const otherSum = others.reduce((a, k) => a + funnelProportions[k], 0);
                const newProps = { ...funnelProportions, [key]: val / 100 };
                if (otherSum > 0) {
                  const remaining = 1 - val / 100;
                  others.forEach(k => {
                    newProps[k] = (funnelProportions[k] / otherSum) * remaining;
                  });
                }
                setFunnelProportions(newProps);
              }}
              style={{
                width:52, background:"#0F172A", border:"1px solid #334155", borderRadius:6,
                padding:"4px 6px", color:funnel.color, fontSize:14, fontWeight:700, textAlign:"center",
                fontFamily:"'JetBrains Mono',monospace", outline:"none",
              }}
            />
            <span style={{ color:"#64748B", fontSize:13 }}>%</span>
          </div>
        ))}
      </div>

      {/* Funnel Cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))", gap:16 }}>
        {Object.entries(FUNNELS).map(([key, funnel]) => (
          <FunnelCard
            key={key}
            funnelKey={key}
            data={funnelData[key].data}
            funnel={funnel}
            channelLeads={funnelData[key].channelLeads}
            budgetUsed={funnelData[key].budgetUsed}
          />
        ))}
      </div>
    </div>
  );
}

function ScheduleTab({ totalAum, funnelProportions }) {
  const [inboundWeeks, setInboundWeeks] = useState({
    0: "aplicacao", 1: "sessao", 2: "leadmagnet", 3: "sessao", 4: "aplicacao",
  });

  // Social bursts: ONLY for Lead Magnets. User edits startDay, duration, weight.
  const [socialBursts, setSocialBursts] = useState([
    { id: 1, startDay: 3, duration: 3, weight: 1.0 },
    { id: 2, startDay: 14, duration: 3, weight: 1.0 },
    { id: 3, startDay: 24, duration: 3, weight: 1.0 },
  ]);

  const addBurst = () => {
    setSocialBursts(prev => [...prev, {
      id: Date.now(), startDay: 1, duration: 3, weight: 1.0,
    }]);
  };

  const removeBurst = (id) => setSocialBursts(prev => prev.filter(b => b.id !== id));

  const updateBurst = (id, field, value) => {
    setSocialBursts(prev => prev.map(b => b.id === id ? { ...b, [field]: value } : b));
  };

  const funnelLeads = useMemo(() => {
    const result = {};
    Object.entries(FUNNELS).forEach(([key, funnel]) => {
      const funnelAum = totalAum * funnelProportions[key];
      const leads = leadsFromAumWeighted(key, funnelAum);
      const channelLeads = {};
      Object.entries(funnel.channelProps).forEach(([ch, prop]) => {
        channelLeads[ch] = leads * prop;
      });
      result[key] = { total: leads, channels: channelLeads };
    });
    return result;
  }, [totalAum, funnelProportions]);

  // Resolve burst leads: distribute leadmagnet social leads across bursts by weight
  const resolvedBursts = useMemo(() => {
    const totalSocialLM = funnelLeads.leadmagnet?.channels?.social || 0;
    const totalWeight = socialBursts.reduce((a, b) => a + b.weight, 0);
    return socialBursts.map(burst => {
      const share = totalWeight > 0 ? burst.weight / totalWeight : 0;
      const leads = Math.round(totalSocialLM * share);
      return { ...burst, funnel: "leadmagnet", leads };
    });
  }, [socialBursts, funnelLeads]);

  const dailyData = useMemo(() => {
    const days = {};
    for (let d = 1; d <= APRIL_DAYS; d++) {
      days[d] = {};
      Object.keys(FUNNELS).forEach(fk => {
        days[d][fk] = { mp: 0, inbound: 0, social: 0, organico: 0 };
      });
    }

    // MP: distributed with weekend reduction (50%)
    Object.keys(FUNNELS).forEach(fk => {
      const baseDaily = funnelLeads[fk].channels.mp / WEIGHTED_DAYS_TOTAL;
      for (let d = 1; d <= APRIL_DAYS; d++) {
        days[d][fk].mp = isWeekendDay(d) ? baseDaily * 0.5 : baseDaily;
      }
    });

    // Orgânico: distributed with weekend reduction (50%)
    Object.keys(FUNNELS).forEach(fk => {
      const baseDaily = funnelLeads[fk].channels.organico / WEIGHTED_DAYS_TOTAL;
      for (let d = 1; d <= APRIL_DAYS; d++) {
        days[d][fk].organico = isWeekendDay(d) ? baseDaily * 0.5 : baseDaily;
      }
    });

    // Inbound: weekly allocation with weekend reduction
    WEEKS.forEach((week, wi) => {
      const targetFunnel = inboundWeeks[wi];
      const totalInboundLeads = funnelLeads[targetFunnel].channels.inbound;

      let totalWeightedForFunnel = 0;
      WEEKS.forEach((w2, wi2) => {
        if (inboundWeeks[wi2] === targetFunnel) {
          totalWeightedForFunnel += getWeightedDaysInRange(w2.days);
        }
      });

      const weightedThisWeek = getWeightedDaysInRange(week.days);
      const weekContribution = totalWeightedForFunnel > 0 ? totalInboundLeads * (weightedThisWeek / totalWeightedForFunnel) : 0;
      const baseDailyInbound = weightedThisWeek > 0 ? weekContribution / weightedThisWeek : 0;

      week.days.forEach(d => {
        days[d][targetFunnel].inbound = isWeekendDay(d) ? baseDailyInbound * 0.5 : baseDailyInbound;
      });
    });

    // Social — Aplicação e Sessão Estratégica: distribuição PERENE (equilibrada o mês inteiro)
    ["aplicacao", "sessao"].forEach(fk => {
      const baseDailySocial = funnelLeads[fk].channels.social / WEIGHTED_DAYS_TOTAL;
      for (let d = 1; d <= APRIL_DAYS; d++) {
        days[d][fk].social = isWeekendDay(d) ? baseDailySocial * 0.5 : baseDailySocial;
      }
    });

    // Social — Lead Magnets: apenas BURSTS
    resolvedBursts.forEach(burst => {
      const burstDays = [];
      for (let i = 0; i < burst.duration; i++) {
        const d = burst.startDay + i;
        if (d >= 1 && d <= APRIL_DAYS) burstDays.push(d);
      }
      const weightedBurstDays = getWeightedDaysInRange(burstDays);
      const baseDailySocial = weightedBurstDays > 0 ? burst.leads / weightedBurstDays : 0;
      burstDays.forEach(d => {
        days[d].leadmagnet.social += isWeekendDay(d) ? baseDailySocial * 0.5 : baseDailySocial;
      });
    });

    return days;
  }, [funnelLeads, inboundWeeks, resolvedBursts]);

  const [viewMode, setViewMode] = useState("consolidated");
  const [selectedFunnel, setSelectedFunnel] = useState("aplicacao");

  // Totals for summary
  const totalLeadsByChannel = useMemo(() => {
    const totals = { mp: 0, inbound: 0, social: 0, organico: 0 };
    for (let d = 1; d <= APRIL_DAYS; d++) {
      Object.keys(FUNNELS).forEach(fk => {
        Object.keys(totals).forEach(ch => { totals[ch] += dailyData[d][fk][ch]; });
      });
    }
    return totals;
  }, [dailyData]);

  const grandTotal = Object.values(totalLeadsByChannel).reduce((a, b) => a + b, 0);

  return (
    <div>
      {/* AuM Context Banner */}
      <div style={{
        background:"linear-gradient(135deg, #1E293B 0%, #0F172A 100%)", borderRadius:12, padding:16, marginBottom:20,
        border:"1px solid #334155", display:"flex", gap:20, flexWrap:"wrap", alignItems:"center",
      }}>
        <div>
          <div style={{ color:"#94A3B8", fontSize:10, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>Meta AuM</div>
          <div style={{ color:"#3B82F6", fontSize:20, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{formatBRL(totalAum)}</div>
        </div>
        <div style={{ width:1, height:36, background:"#334155" }}/>
        <div>
          <div style={{ color:"#94A3B8", fontSize:10, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>Total Leads</div>
          <div style={{ color:"#F8FAFC", fontSize:20, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(grandTotal)}</div>
        </div>
        <div style={{ width:1, height:36, background:"#334155" }}/>
        {Object.entries(CHANNEL_NAMES).map(([ch, name]) => (
          <div key={ch}>
            <div style={{ color:CHANNEL_COLORS[ch], fontSize:10, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>{name}</div>
            <div style={{ color:CHANNEL_COLORS[ch], fontSize:16, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(totalLeadsByChannel[ch])}</div>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", gap:12, marginBottom:20, flexWrap:"wrap", alignItems:"center" }}>
        <span style={{ color:"#94A3B8", fontSize:13, fontFamily:"'DM Sans',sans-serif" }}>Visualização:</span>
        {[
          { id:"consolidated", label:"Consolidado" },
          { id:"byFunnel", label:"Por Funil" },
        ].map(v => (
          <button key={v.id} onClick={() => setViewMode(v.id)} style={{
            padding:"8px 16px", borderRadius:8, border:"none", cursor:"pointer", fontSize:13,
            fontFamily:"'DM Sans',sans-serif", fontWeight:600, transition:"all 0.2s",
            background: viewMode===v.id ? "#334155" : "#1E293B",
            color: viewMode===v.id ? "#F8FAFC" : "#64748B",
          }}>{v.label}</button>
        ))}

        {viewMode === "byFunnel" && (
          <select
            value={selectedFunnel}
            onChange={e => setSelectedFunnel(e.target.value)}
            style={{
              padding:"8px 12px", borderRadius:8, border:"1px solid #334155", background:"#0F172A",
              color:"#F8FAFC", fontSize:13, fontFamily:"'DM Sans',sans-serif", cursor:"pointer", outline:"none",
            }}
          >
            {Object.entries(FUNNELS).map(([k, f]) => (
              <option key={k} value={k}>{f.name}</option>
            ))}
          </select>
        )}
      </div>

      {/* Inbound Weekly Config */}
      <div style={{ background:"#1E293B", borderRadius:12, padding:16, marginBottom:16 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
          <div style={{ width:10, height:10, borderRadius:2, background:CHANNEL_COLORS.inbound }}/>
          <span style={{ color:"#E2E8F0", fontSize:14, fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>
            Inbound — Distribuição Semanal
          </span>
        </div>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {WEEKS.map((week, wi) => (
            <div key={wi} style={{ display:"flex", alignItems:"center", gap:6, background:"#0F172A", borderRadius:8, padding:"8px 12px" }}>
              <span style={{ color:"#94A3B8", fontSize:12, fontFamily:"'DM Sans',sans-serif", minWidth:72 }}>{week.label}</span>
              <select
                value={inboundWeeks[wi]}
                onChange={e => setInboundWeeks(prev => ({ ...prev, [wi]: e.target.value }))}
                style={{
                  padding:"4px 8px", borderRadius:6, border:"1px solid #334155", background:"#1E293B",
                  color:"#F8FAFC", fontSize:12, fontFamily:"'DM Sans',sans-serif", cursor:"pointer", outline:"none",
                }}
              >
                {Object.entries(FUNNELS).map(([k, f]) => (
                  <option key={k} value={k}>{f.name}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* Social Config */}
      <div style={{ background:"#1E293B", borderRadius:12, padding:16, marginBottom:20 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
          <div style={{ width:10, height:10, borderRadius:2, background:CHANNEL_COLORS.social }}/>
          <span style={{ color:"#E2E8F0", fontSize:14, fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>
            Social — Distribuição
          </span>
        </div>

        {/* Perene info */}
        <div style={{
          background:"#0F172A", borderRadius:8, padding:"10px 14px", marginBottom:14,
          display:"flex", gap:16, flexWrap:"wrap", alignItems:"center",
        }}>
          <span style={{ color:"#94A3B8", fontSize:12, fontFamily:"'DM Sans',sans-serif" }}>📌 Distribuição perene (equilibrada no mês):</span>
          {["aplicacao", "sessao"].map(fk => (
            <div key={fk} style={{ display:"flex", alignItems:"center", gap:6 }}>
              <div style={{ width:6, height:6, borderRadius:1, background:FUNNELS[fk].color }}/>
              <span style={{ color:FUNNELS[fk].color, fontSize:12, fontFamily:"'DM Sans',sans-serif" }}>{FUNNELS[fk].name}</span>
              <span style={{ color:"#CBD5E1", fontSize:12, fontWeight:600, fontFamily:"'JetBrains Mono',monospace" }}>
                {formatNum(funnelLeads[fk].channels.social)} leads
              </span>
            </div>
          ))}
        </div>

        {/* Bursts — Lead Magnets only */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            <div style={{ width:6, height:6, borderRadius:1, background:FUNNELS.leadmagnet.color }}/>
            <span style={{ color:"#10B981", fontSize:13, fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>
              Bursts — Lead Magnets ({formatNum(funnelLeads.leadmagnet?.channels?.social || 0)} leads)
            </span>
          </div>
          <button onClick={addBurst} style={{
            padding:"6px 14px", borderRadius:8, border:"1px solid #10B981", background:"transparent",
            color:"#10B981", fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"'DM Sans',sans-serif",
          }}>+ Novo Burst</button>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {socialBursts.map((burst, idx) => {
            const resolved = resolvedBursts.find(rb => rb.id === burst.id);
            const autoLeads = resolved ? resolved.leads : 0;
            return (
            <div key={burst.id} style={{
              display:"flex", gap:10, alignItems:"center", background:"#0F172A",
              borderRadius:8, padding:"10px 14px", flexWrap:"wrap",
            }}>
              <span style={{ color:"#10B981", fontSize:12, fontWeight:600, fontFamily:"'DM Sans',sans-serif", minWidth:64 }}>
                Burst {idx + 1}
              </span>
              <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                <span style={{ color:"#64748B", fontSize:11, fontFamily:"'DM Sans',sans-serif" }}>Dia</span>
                <input type="number" min={1} max={30} value={burst.startDay}
                  onChange={e => updateBurst(burst.id, "startDay", Math.max(1, Math.min(30, Number(e.target.value))))}
                  style={{ width:44, padding:"5px 6px", borderRadius:6, border:"1px solid #334155", background:"#1E293B", color:"#F8FAFC", fontSize:12, textAlign:"center", fontFamily:"'JetBrains Mono',monospace", outline:"none" }}
                />
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                <span style={{ color:"#64748B", fontSize:11, fontFamily:"'DM Sans',sans-serif" }}>Duração</span>
                <input type="number" min={1} max={15} value={burst.duration}
                  onChange={e => updateBurst(burst.id, "duration", Math.max(1, Math.min(15, Number(e.target.value))))}
                  style={{ width:44, padding:"5px 6px", borderRadius:6, border:"1px solid #334155", background:"#1E293B", color:"#F8FAFC", fontSize:12, textAlign:"center", fontFamily:"'JetBrains Mono',monospace", outline:"none" }}
                />
                <span style={{ color:"#475569", fontSize:11 }}>dias</span>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                <span style={{ color:"#64748B", fontSize:11, fontFamily:"'DM Sans',sans-serif" }}>Peso</span>
                <input type="number" min={0.1} step={0.1} value={burst.weight}
                  onChange={e => updateBurst(burst.id, "weight", Math.max(0.1, Number(e.target.value)))}
                  style={{ width:50, padding:"5px 6px", borderRadius:6, border:"1px solid #334155", background:"#1E293B", color:"#F8FAFC", fontSize:12, textAlign:"center", fontFamily:"'JetBrains Mono',monospace", outline:"none" }}
                />
              </div>
              <div style={{
                padding:"4px 10px", borderRadius:6, background:"#10B98122", border:"1px solid #10B98144",
              }}>
                <span style={{ color:"#10B981", fontSize:12, fontWeight:600, fontFamily:"'JetBrains Mono',monospace" }}>
                  → {autoLeads} leads
                </span>
              </div>
              <button onClick={() => removeBurst(burst.id)} style={{
                padding:"4px 10px", borderRadius:6, border:"none", background:"#7F1D1D",
                color:"#FCA5A5", fontSize:12, cursor:"pointer", marginLeft:"auto",
              }}>✕</button>
            </div>
            );
          })}
        </div>
      </div>

      {/* Daily Table */}
      <div style={{ background:"#1E293B", borderRadius:12, overflow:"hidden" }}>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12, fontFamily:"'DM Sans',sans-serif" }}>
            <thead>
              <tr style={{ background:"#0F172A" }}>
                <th style={{ padding:"10px 12px", color:"#94A3B8", textAlign:"left", fontWeight:600, position:"sticky", left:0, background:"#0F172A", zIndex:2, minWidth:80 }}>Dia</th>
                {viewMode === "consolidated" ? (
                  <>
                    {Object.entries(CHANNEL_NAMES).map(([ch, name]) => (
                      <th key={ch} style={{ padding:"10px 8px", color:CHANNEL_COLORS[ch], textAlign:"right", fontWeight:600, minWidth:85 }}>{name}</th>
                    ))}
                    <th style={{ padding:"10px 12px", color:"#F8FAFC", textAlign:"right", fontWeight:700, minWidth:70 }}>Total</th>
                  </>
                ) : (
                  <>
                    {Object.entries(CHANNEL_NAMES).map(([ch, name]) => (
                      <th key={ch} style={{ padding:"10px 8px", color:CHANNEL_COLORS[ch], textAlign:"right", fontWeight:600, minWidth:85 }}>{name}</th>
                    ))}
                    <th style={{ padding:"10px 12px", color:"#F8FAFC", textAlign:"right", fontWeight:700, minWidth:70 }}>Total</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: APRIL_DAYS }, (_, i) => i + 1).map(d => {
                let channelTotals = { mp: 0, inbound: 0, social: 0, organico: 0 };

                if (viewMode === "consolidated") {
                  Object.keys(FUNNELS).forEach(fk => {
                    Object.keys(channelTotals).forEach(ch => {
                      channelTotals[ch] += dailyData[d][fk][ch];
                    });
                  });
                } else {
                  Object.keys(channelTotals).forEach(ch => {
                    channelTotals[ch] = dailyData[d][selectedFunnel][ch];
                  });
                }

                const dayTotal = Object.values(channelTotals).reduce((a, b) => a + b, 0);
                const isWeekend = [0, 6].includes(new Date(2026, 3, d).getDay());
                const isWeekStart = WEEKS.some(w => w.days[0] === d);

                return (
                  <tr key={d} style={{
                    background: isWeekend ? "#0F172A44" : "transparent",
                    borderTop: isWeekStart ? "2px solid #334155" : undefined,
                  }}>
                    <td style={{
                      padding:"8px 12px", color: isWeekend ? "#64748B" : "#CBD5E1", fontWeight:600,
                      position:"sticky", left:0, background: isWeekend ? "#192033" : "#1E293B", zIndex:1,
                    }}>
                      {d.toString().padStart(2, "0")}/04 <span style={{ color:"#475569", fontSize:11 }}>{DAY_NAMES_APR[d]}</span>
                    </td>
                    {Object.keys(CHANNEL_NAMES).map(ch => (
                      <td key={ch} style={{
                        padding:"8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace",
                        color: channelTotals[ch] > 0 ? CHANNEL_COLORS[ch] : "#334155",
                        fontSize:12, fontWeight: channelTotals[ch] > 0 ? 500 : 400,
                      }}>
                        {channelTotals[ch] > 0 ? channelTotals[ch].toFixed(1) : "—"}
                      </td>
                    ))}
                    <td style={{
                      padding:"8px 12px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace",
                      color:"#F8FAFC", fontSize:12, fontWeight:700,
                    }}>
                      {dayTotal.toFixed(1)}
                    </td>
                  </tr>
                );
              })}
              {/* Totals Row */}
              <tr style={{ background:"#0F172A", borderTop:"2px solid #334155" }}>
                <td style={{ padding:"10px 12px", color:"#F8FAFC", fontWeight:700, position:"sticky", left:0, background:"#0F172A", zIndex:1 }}>
                  TOTAL
                </td>
                {Object.keys(CHANNEL_NAMES).map(ch => {
                  let total = 0;
                  for (let d = 1; d <= APRIL_DAYS; d++) {
                    if (viewMode === "consolidated") {
                      Object.keys(FUNNELS).forEach(fk => { total += dailyData[d][fk][ch]; });
                    } else {
                      total += dailyData[d][selectedFunnel][ch];
                    }
                  }
                  return (
                    <td key={ch} style={{
                      padding:"10px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace",
                      color:CHANNEL_COLORS[ch], fontSize:13, fontWeight:700,
                    }}>
                      {formatNum(total)}
                    </td>
                  );
                })}
                <td style={{
                  padding:"10px 12px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace",
                  color:"#F8FAFC", fontSize:14, fontWeight:700,
                }}>
                  {(() => {
                    let total = 0;
                    for (let d = 1; d <= APRIL_DAYS; d++) {
                      Object.keys(CHANNEL_NAMES).forEach(ch => {
                        if (viewMode === "consolidated") {
                          Object.keys(FUNNELS).forEach(fk => { total += dailyData[d][fk][ch]; });
                        } else {
                          total += dailyData[d][selectedFunnel][ch];
                        }
                      });
                    }
                    return formatNum(total);
                  })()}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const SAT_AUM = 800000;
const MIN_TICKET = 300000;
const SAT_CLIENTES = Math.max(1, Math.floor(SAT_AUM / MIN_TICKET));
const SAT_TKM = SAT_AUM / SAT_CLIENTES;

function calcDailyTargets(totalAum) {
  const days = {};
  let accumulated = 0;

  WEEKS.forEach((week, wi) => {
    const weekPct = wi < 3 ? WEEK_AUM_DISTRIBUTION[wi] : WEEK_AUM_DISTRIBUTION[3];
    const weekAum = totalAum * weekPct;

    const saturdays = week.days.filter(d => new Date(2026, 3, d).getDay() === 6);
    const weekdays = week.days.filter(d => { const dow = new Date(2026, 3, d).getDay(); return dow !== 0 && dow !== 6; });

    let effectiveWeekAum = weekAum;
    if (wi === 3) {
      const w4wd = weekdays.length;
      const w5wd = WEEKS[4] ? WEEKS[4].days.filter(d => { const dow = new Date(2026, 3, d).getDay(); return dow !== 0 && dow !== 6; }).length : 0;
      const w4Sats = saturdays.length;
      const w5Sats = WEEKS[4] ? WEEKS[4].days.filter(d => new Date(2026, 3, d).getDay() === 6).length : 0;
      const totalSatAum = (w4Sats + w5Sats) * SAT_AUM;
      const remaining = weekAum - totalSatAum;
      const totalWd = w4wd + w5wd;
      effectiveWeekAum = (w4Sats * SAT_AUM) + (totalWd > 0 ? remaining * (w4wd / totalWd) : 0);
    }
    if (wi === 4) {
      const w4wd = WEEKS[3].days.filter(d => { const dow = new Date(2026, 3, d).getDay(); return dow !== 0 && dow !== 6; }).length;
      const w5wd = weekdays.length;
      const w4Sats = WEEKS[3].days.filter(d => new Date(2026, 3, d).getDay() === 6).length;
      const w5Sats = saturdays.length;
      const totalSatAum = (w4Sats + w5Sats) * SAT_AUM;
      const remaining = (totalAum * WEEK_AUM_DISTRIBUTION[3]) - totalSatAum;
      const totalWd = w4wd + w5wd;
      effectiveWeekAum = (w5Sats * SAT_AUM) + (totalWd > 0 ? remaining * (w5wd / totalWd) : 0);
    }

    const satAumThisWeek = saturdays.length * SAT_AUM;
    const weekdayPoolAum = Math.max(0, effectiveWeekAum - satAumThisWeek);
    const rawWeekdayTotalClients = weekdayPoolAum / TICKET_MEDIO;

    let weekdayClientsArr = [];
    if (weekdays.length > 0) {
      const basePerDay = rawWeekdayTotalClients / weekdays.length;
      let totalAssigned = 0;
      weekdayClientsArr = weekdays.map((d, i) => {
        if (i < weekdays.length - 1) {
          const c = Math.round(basePerDay);
          totalAssigned += c;
          return { day: d, clientes: Math.max(1, c) };
        } else {
          const rem = Math.round(rawWeekdayTotalClients) - totalAssigned;
          return { day: d, clientes: Math.max(1, rem) };
        }
      });
    }

    week.days.forEach(d => {
      const dow = new Date(2026, 3, d).getDay();
      let dayAum = 0, clientes = 0, tkm = 0;
      if (dow === 0) {
        dayAum = 0; clientes = 0; tkm = 0;
      } else if (dow === 6) {
        clientes = SAT_CLIENTES; dayAum = SAT_AUM; tkm = SAT_TKM / 1000;
      } else {
        const found = weekdayClientsArr.find(w => w.day === d);
        clientes = found ? found.clientes : 0;
        dayAum = clientes * TICKET_MEDIO; tkm = clientes > 0 ? TICKET_MEDIO / 1000 : 0;
      }
      accumulated += dayAum;
      days[d] = { aum: dayAum, clientes, tkm, accumulated };
    });
  });

  return days;
}

function ConsolidationTab({ totalAum, digitalAum, mgmAum, salesRealized }) {
  const dailyAumData = useMemo(() => calcDailyTargets(totalAum), [totalAum]);
  const dailyDigital = useMemo(() => calcDailyTargets(digitalAum || 0), [digitalAum]);
  const dailyMgm = useMemo(() => calcDailyTargets(mgmAum || 0), [mgmAum]);

  // Weekly summaries with realized
  const weeklySummaries = useMemo(() => {
    return WEEKS.map((week) => {
      let weekAum = 0, weekClientes = 0, realAum = 0, realCli = 0, rDigAum = 0, rMgmAum = 0;
      week.days.forEach(d => {
        weekAum += dailyAumData[d].aum;
        weekClientes += dailyAumData[d].clientes;
        rDigAum += salesRealized?.[d]?.digitalAum || 0;
        rMgmAum += salesRealized?.[d]?.mgmAum || 0;
        realCli += (salesRealized?.[d]?.digitalCli || 0) + (salesRealized?.[d]?.mgmCli || 0);
      });
      realAum = rDigAum + rMgmAum;
      const weekTkm = weekClientes > 0 ? weekAum / weekClientes / 1000 : 0;
      const pctOfTotal = totalAum > 0 ? (weekAum / totalAum) * 100 : 0;
      const pctReal = weekAum > 0 ? (realAum / weekAum) * 100 : 0;
      return { weekAum, weekClientes, weekTkm, pctOfTotal, realAum, realCli, pctReal };
    });
  }, [dailyAumData, totalAum, salesRealized]);

  const monthTotal = useMemo(() => {
    let aum = 0, clientes = 0, rAum = 0, rCli = 0, rDigAum = 0, rMgmAum = 0;
    for (let d = 1; d <= APRIL_DAYS; d++) {
      aum += dailyAumData[d].aum;
      clientes += dailyAumData[d].clientes;
      rDigAum += salesRealized?.[d]?.digitalAum || 0;
      rMgmAum += salesRealized?.[d]?.mgmAum || 0;
      rCli += (salesRealized?.[d]?.digitalCli || 0) + (salesRealized?.[d]?.mgmCli || 0);
    }
    rAum = rDigAum + rMgmAum;
    return { aum, clientes, tkm: clientes > 0 ? aum / clientes / 1000 : 0, rAum, rCli, rDigAum, rMgmAum };
  }, [dailyAumData, salesRealized]);

  return (
    <div>
      {/* Info Box */}
      <div style={{
        background:"linear-gradient(135deg, #1E293B 0%, #0F172A 100%)", borderRadius:12, padding:16, marginBottom:20,
        border:"1px solid #334155", display:"flex", gap:20, flexWrap:"wrap", alignItems:"center",
      }}>
        <div style={{ flex:1, minWidth:200 }}>
          <div style={{ color:"#94A3B8", fontSize:11, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif", marginBottom:6 }}>
            Meta AuM Mensal
          </div>
          <div style={{ color:"#3B82F6", fontSize:22, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{formatBRL(totalAum)}</div>
        </div>
        <div style={{ flex:1, minWidth:200 }}>
          <div style={{ color:"#94A3B8", fontSize:11, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif", marginBottom:6 }}>
            AuM Realizado (ajustado)
          </div>
          <div style={{ color: Math.abs(monthTotal.aum - totalAum) / totalAum < 0.02 ? "#10B981" : "#F59E0B", fontSize:22, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>
            {formatBRL(monthTotal.aum)}
          </div>
        </div>
        <div>
          <div style={{ color:"#94A3B8", fontSize:11, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif", marginBottom:6 }}>Total Clientes</div>
          <div style={{ color:"#10B981", fontSize:22, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{monthTotal.clientes}</div>
        </div>
        <div>
          <div style={{ color:"#94A3B8", fontSize:11, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif", marginBottom:6 }}>TKM Médio</div>
          <div style={{ color:"#F59E0B", fontSize:22, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>R$ {Math.round(monthTotal.tkm).toLocaleString("pt-BR")}</div>
        </div>
      </div>

      <div style={{
        background:"#1E293B55", borderRadius:8, padding:"10px 14px", marginBottom:20, display:"flex", gap:16, flexWrap:"wrap",
        border:"1px dashed #334155", fontSize:11, color:"#64748B", fontFamily:"'DM Sans',sans-serif",
      }}>
        <span>📌 Dias úteis: TKM R$ {(TICKET_MEDIO/1000).toLocaleString("pt-BR")}</span>
        <span>📌 Sábados: AuM R$ 800 mil · TKM mín R$ {(MIN_TICKET/1000).toLocaleString("pt-BR")} · {SAT_CLIENTES} clientes</span>
        <span>📌 Domingos: zero</span>
        <span>📌 Clientes sempre inteiros</span>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))", gap:12, marginBottom:24 }}>
        {WEEKS.map((week, wi) => {
          const s = weeklySummaries[wi];
          const targetPct = wi < 3 ? WEEK_AUM_DISTRIBUTION[wi] * 100 : (wi === 3 ? "—" : "—");
          return (
            <div key={wi} style={{
              background:"#1E293B", borderRadius:12, padding:16, border:"1px solid #334155",
              position:"relative", overflow:"hidden",
            }}>
              <div style={{
                position:"absolute", top:0, left:0, right:0, height:3,
                background: wi < 4 ? `linear-gradient(90deg, #3B82F6 ${s.pctOfTotal}%, #334155 ${s.pctOfTotal}%)` : "#334155",
              }}/>
              <div style={{ color:"#94A3B8", fontSize:11, textTransform:"uppercase", letterSpacing:1, marginBottom:10, fontFamily:"'DM Sans',sans-serif" }}>
                {week.label} {wi <= 3 && <span style={{ color:"#64748B" }}>({wi < 3 ? (WEEK_AUM_DISTRIBUTION[wi]*100).toFixed(0) : (WEEK_AUM_DISTRIBUTION[3]*100).toFixed(0)}%)</span>}
              </div>
              <div style={{ color:"#F8FAFC", fontSize:18, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>
                {formatBRL(s.weekAum)}
              </div>
              {s.realAum > 0 && (
                <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:4 }}>
                  <span style={{ color: s.pctReal >= 100 ? "#10B981" : s.pctReal >= 70 ? "#F59E0B" : "#EF4444", fontSize:13, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>
                    {formatBRL(s.realAum)}
                  </span>
                  <span style={{ padding:"2px 6px", borderRadius:4, fontSize:9, fontWeight:700, background: s.pctReal >= 100 ? "#10B98118" : "#EF444418", color: s.pctReal >= 100 ? "#10B981" : "#EF4444" }}>
                    {s.pctReal.toFixed(0)}%
                  </span>
                </div>
              )}
              <div style={{ display:"flex", gap:16, marginTop:8 }}>
                <div>
                  <div style={{ color:"#64748B", fontSize:10, fontFamily:"'DM Sans',sans-serif" }}>Clientes</div>
                  <div style={{ color:"#10B981", fontSize:14, fontWeight:600, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(s.weekClientes)}{s.realCli > 0 ? ` / ${s.realCli}` : ""}</div>
                </div>
                <div>
                  <div style={{ color:"#64748B", fontSize:10, fontFamily:"'DM Sans',sans-serif" }}>TKM</div>
                  <div style={{ color:"#F59E0B", fontSize:14, fontWeight:600, fontFamily:"'JetBrains Mono',monospace" }}>R$ {Math.round(s.weekTkm).toLocaleString("pt-BR")}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Daily Table */}
      <div style={{ background:"#1E293B", borderRadius:12, overflow:"hidden" }}>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12, fontFamily:"'DM Sans',sans-serif" }}>
            <thead>
              <tr style={{ background:"#0F172A" }}>
                <th style={{ padding:"10px 12px", color:"#94A3B8", textAlign:"left", fontWeight:600, position:"sticky", left:0, background:"#0F172A", zIndex:2, minWidth:80 }}>Dia</th>
                <th style={{ padding:"10px 8px", color:"#F8FAFC", textAlign:"right", fontWeight:700, minWidth:110, fontSize:10 }}>Meta Total</th>
                <th style={{ padding:"10px 8px", color:"#3B82F6", textAlign:"right", fontWeight:600, minWidth:100, fontSize:10 }}>Meta Digital</th>
                <th style={{ padding:"10px 8px", color:"#8B5CF6", textAlign:"right", fontWeight:600, minWidth:100, fontSize:10 }}>Real Digital</th>
                <th style={{ padding:"10px 8px", color:"#F97316", textAlign:"right", fontWeight:600, minWidth:100, fontSize:10 }}>Meta Prospecção</th>
                <th style={{ padding:"10px 8px", color:"#EC4899", textAlign:"right", fontWeight:600, minWidth:100, fontSize:10 }}>Real Prospecção</th>
                <th style={{ padding:"10px 8px", color:"#10B981", textAlign:"right", fontWeight:600, minWidth:70, fontSize:10 }}>Meta Cli</th>
                <th style={{ padding:"10px 8px", color:"#14B8A6", textAlign:"right", fontWeight:600, minWidth:70, fontSize:10 }}>Real Cli</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: APRIL_DAYS }, (_, i) => i + 1).map(d => {
                const row = dailyAumData[d];
                const dg = dailyDigital[d] || {aum:0,clientes:0};
                const mg = dailyMgm[d] || {aum:0,clientes:0};
                const rDig = salesRealized?.[d]?.digitalAum || 0;
                const rMgm = salesRealized?.[d]?.mgmAum || 0;
                const rCli = (salesRealized?.[d]?.digitalCli || 0) + (salesRealized?.[d]?.mgmCli || 0);
                const isSunday = new Date(2026, 3, d).getDay() === 0;
                const isSaturday = new Date(2026, 3, d).getDay() === 6;
                const isWeekStart = WEEKS.some(w => w.days[0] === d);
                const pctMonth = totalAum > 0 ? (row.accumulated / totalAum) * 100 : 0;

                return (
                  <tr key={d} style={{
                    background: isSunday ? "#7F1D1D11" : isSaturday ? "#0F172A44" : "transparent",
                    borderTop: isWeekStart ? "2px solid #334155" : undefined,
                  }}>
                    <td style={{ padding:"6px 10px", fontWeight:600, color: isSunday ? "#EF4444" : isSaturday ? "#F59E0B" : "#CBD5E1", position:"sticky", left:0, zIndex:1, background: isSunday ? "#1a1520" : isSaturday ? "#192033" : "#1E293B", fontSize:11 }}>
                      {d.toString().padStart(2,"0")}/04 <span style={{ color:"#475569", fontSize:10 }}>{DAY_NAMES_APR[d]}</span>
                    </td>
                    <td style={{ padding:"6px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#F8FAFC", fontWeight:700, fontSize:11 }}>
                      {isSunday ? "—" : formatBRL(row.aum)}
                    </td>
                    <td style={{ padding:"6px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#3B82F6", fontWeight:500, fontSize:11 }}>
                      {isSunday ? "—" : formatBRL(dg.aum)}
                    </td>
                    <td style={{ padding:"6px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color: rDig > 0 ? "#8B5CF6" : "#334155", fontWeight:600, fontSize:11 }}>
                      {rDig > 0 ? formatBRL(rDig) : "—"}
                    </td>
                    <td style={{ padding:"6px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#F97316", fontWeight:500, fontSize:11 }}>
                      {isSunday ? "—" : formatBRL(mg.aum)}
                    </td>
                    <td style={{ padding:"6px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color: rMgm > 0 ? "#EC4899" : "#334155", fontWeight:600, fontSize:11 }}>
                      {rMgm > 0 ? formatBRL(rMgm) : "—"}
                    </td>
                    <td style={{ padding:"6px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#10B981", fontWeight:500, fontSize:11 }}>
                      {isSunday ? "—" : row.clientes}
                    </td>
                    <td style={{ padding:"6px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color: rCli > 0 ? "#14B8A6" : "#334155", fontWeight:500, fontSize:11 }}>
                      {rCli > 0 ? rCli : "—"}
                    </td>
                  </tr>
                );
              })}
              {/* Totals */}
              <tr style={{ background:"#0F172A", borderTop:"2px solid #334155" }}>
                <td style={{ padding:"10px 10px", color:"#F8FAFC", fontWeight:700, position:"sticky", left:0, background:"#0F172A", zIndex:1 }}>TOTAL</td>
                <td style={{ padding:"8px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#F8FAFC", fontWeight:700, fontSize:12 }}>
                  {formatBRL(monthTotal.aum)}
                </td>
                <td style={{ padding:"8px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#3B82F6", fontWeight:700, fontSize:12 }}>
                  {formatBRL((digitalAum || 0))}
                </td>
                <td style={{ padding:"8px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#8B5CF6", fontWeight:700, fontSize:12 }}>
                  {formatBRL(monthTotal.rDigAum)}
                </td>
                <td style={{ padding:"8px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#F97316", fontWeight:700, fontSize:12 }}>
                  {formatBRL((mgmAum || 0))}
                </td>
                <td style={{ padding:"8px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#EC4899", fontWeight:700, fontSize:12 }}>
                  {formatBRL(monthTotal.rMgmAum)}
                </td>
                <td style={{ padding:"8px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#10B981", fontWeight:700, fontSize:12 }}>
                  {monthTotal.clientes}
                </td>
                <td style={{ padding:"8px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#14B8A6", fontWeight:700, fontSize:12 }}>
                  {monthTotal.rCli}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ChannelTable({ title, titleColor, data, accentColor }) {
  const cols = [
    { key: "canal", label: "Canal", align: "left" },
    { key: "leads", label: "Leads", align: "right" },
    { key: "rm", label: "Reuniões Marcadas", align: "right" },
    { key: "rr", label: "Reuniões Realizadas", align: "right" },
    { key: "vendas", label: "Vendas", align: "right" },
    { key: "aum", label: "AuM", align: "right", isCurrency: true },
  ];

  return (
    <div style={{ background:"#1E293B", borderRadius:14, overflow:"hidden", position:"relative" }}>
      <div style={{
        position:"absolute", top:0, left:0, right:0, height:3,
        background:`linear-gradient(90deg, ${accentColor}, ${accentColor}66)`,
      }}/>
      <div style={{ padding:"18px 20px 10px", borderBottom:"1px solid #334155" }}>
        <h3 style={{ margin:0, color:titleColor, fontSize:16, fontWeight:700, fontFamily:"'DM Sans',sans-serif" }}>
          {title}
        </h3>
      </div>
      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontFamily:"'DM Sans',sans-serif" }}>
          <thead>
            <tr style={{ background:"#0F172A" }}>
              {cols.map(c => (
                <th key={c.key} style={{
                  padding:"10px 16px", fontSize:12, fontWeight:600, textAlign:c.align,
                  color: c.key === "canal" ? "#F8FAFC" : accentColor,
                  textTransform:"uppercase", letterSpacing:0.5,
                }}>{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, ri) => (
              <tr key={ri} style={{
                borderBottom:"1px solid #334155",
                background: ri % 2 === 0 ? "transparent" : "#0F172A22",
              }}>
                <td style={{
                  padding:"10px 16px", fontSize:13, fontWeight:600, color:"#E2E8F0",
                  display:"flex", alignItems:"center", gap:8,
                }}>
                  <div style={{ width:8, height:8, borderRadius:2, background:CHANNEL_COLORS[row.channelKey], flexShrink:0 }}/>
                  {row.canal}
                </td>
                <td style={{ padding:"10px 16px", textAlign:"right", fontSize:13, fontWeight:500, color:"#CBD5E1", fontFamily:"'JetBrains Mono',monospace" }}>
                  {formatNum(row.leads)}
                </td>
                <td style={{ padding:"10px 16px", textAlign:"right", fontSize:13, fontWeight:500, color:"#CBD5E1", fontFamily:"'JetBrains Mono',monospace" }}>
                  {formatNum(row.rm)}
                </td>
                <td style={{ padding:"10px 16px", textAlign:"right", fontSize:13, fontWeight:500, color:"#CBD5E1", fontFamily:"'JetBrains Mono',monospace" }}>
                  {formatNum(row.rr)}
                </td>
                <td style={{ padding:"10px 16px", textAlign:"right", fontSize:13, fontWeight:600, color:"#10B981", fontFamily:"'JetBrains Mono',monospace" }}>
                  {formatNum(row.vendas)}
                </td>
                <td style={{ padding:"10px 16px", textAlign:"right", fontSize:13, fontWeight:700, color:accentColor, fontFamily:"'JetBrains Mono',monospace" }}>
                  {formatBRL(row.aum)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr style={{ background:"#0F172A", borderTop:"2px solid " + accentColor + "44" }}>
              <td style={{ padding:"12px 16px", fontSize:13, fontWeight:700, color:"#F8FAFC" }}>Total</td>
              <td style={{ padding:"12px 16px", textAlign:"right", fontSize:14, fontWeight:700, color:"#F8FAFC", fontFamily:"'JetBrains Mono',monospace" }}>
                {formatNum(data.totals.leads)}
              </td>
              <td style={{ padding:"12px 16px", textAlign:"right", fontSize:14, fontWeight:700, color:"#F8FAFC", fontFamily:"'JetBrains Mono',monospace" }}>
                {formatNum(data.totals.rm)}
              </td>
              <td style={{ padding:"12px 16px", textAlign:"right", fontSize:14, fontWeight:700, color:"#F8FAFC", fontFamily:"'JetBrains Mono',monospace" }}>
                {formatNum(data.totals.rr)}
              </td>
              <td style={{ padding:"12px 16px", textAlign:"right", fontSize:14, fontWeight:700, color:"#10B981", fontFamily:"'JetBrains Mono',monospace" }}>
                {formatNum(data.totals.vendas)}
              </td>
              <td style={{ padding:"12px 16px", textAlign:"right", fontSize:14, fontWeight:700, color:accentColor, fontFamily:"'JetBrains Mono',monospace" }}>
                {formatBRL(data.totals.aum)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

function ChannelsTab({ totalAum, funnelProportions }) {
  const channelKeys = ["mp", "inbound", "social", "organico"];

  const buildTableData = useCallback((funnelKey) => {
    const funnel = FUNNELS[funnelKey];
    const funnelAum = totalAum * funnelProportions[funnelKey];
    const totalLeads = leadsFromAumWeighted(funnelKey, funnelAum);

    const rows = channelKeys.map(ch => {
      const leads = totalLeads * funnel.channelProps[ch];
      const rmRate = getRmRate(funnelKey, ch);
      const rm = leads * rmRate;
      const rr = rm * funnel.rates.rr;
      const vendas = rr * funnel.rates.vendas;
      const aum = vendas * TICKET_MEDIO;
      return { channelKey: ch, canal: CHANNEL_NAMES[ch], leads, rm, rr, vendas, aum };
    });

    const totals = rows.reduce((acc, r) => ({
      leads: acc.leads + r.leads,
      rm: acc.rm + r.rm,
      rr: acc.rr + r.rr,
      vendas: acc.vendas + r.vendas,
      aum: acc.aum + r.aum,
    }), { leads:0, rm:0, rr:0, vendas:0, aum:0 });

    return { rows, totals };
  }, [totalAum, funnelProportions]);

  const geralData = useMemo(() => {
    const allFunnelData = Object.keys(FUNNELS).map(fk => buildTableData(fk));

    const rows = channelKeys.map(ch => {
      const combined = allFunnelData.reduce((acc, fd) => {
        const row = fd.rows.find(r => r.channelKey === ch);
        return {
          leads: acc.leads + row.leads,
          rm: acc.rm + row.rm,
          rr: acc.rr + row.rr,
          vendas: acc.vendas + row.vendas,
          aum: acc.aum + row.aum,
        };
      }, { leads:0, rm:0, rr:0, vendas:0, aum:0 });
      return { channelKey: ch, canal: CHANNEL_NAMES[ch], ...combined };
    });

    const totals = rows.reduce((acc, r) => ({
      leads: acc.leads + r.leads,
      rm: acc.rm + r.rm,
      rr: acc.rr + r.rr,
      vendas: acc.vendas + r.vendas,
      aum: acc.aum + r.aum,
    }), { leads:0, rm:0, rr:0, vendas:0, aum:0 });

    return { rows, totals };
  }, [buildTableData]);

  const aplicacaoData = useMemo(() => buildTableData("aplicacao"), [buildTableData]);
  const sessaoData = useMemo(() => buildTableData("sessao"), [buildTableData]);
  const leadmagnetData = useMemo(() => buildTableData("leadmagnet"), [buildTableData]);

  return (
    <div>
      {/* AuM Context */}
      <div style={{
        background:"linear-gradient(135deg, #1E293B 0%, #0F172A 100%)", borderRadius:12, padding:16, marginBottom:24,
        border:"1px solid #334155", display:"flex", gap:20, flexWrap:"wrap", alignItems:"center",
      }}>
        <div>
          <div style={{ color:"#94A3B8", fontSize:10, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>Meta AuM</div>
          <div style={{ color:"#3B82F6", fontSize:20, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{formatBRL(totalAum)}</div>
        </div>
        <div style={{ width:1, height:36, background:"#334155" }}/>
        <div>
          <div style={{ color:"#94A3B8", fontSize:10, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>Total Vendas</div>
          <div style={{ color:"#10B981", fontSize:20, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(geralData.totals.vendas)}</div>
        </div>
        <div style={{ width:1, height:36, background:"#334155" }}/>
        <div>
          <div style={{ color:"#94A3B8", fontSize:10, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>Total Leads</div>
          <div style={{ color:"#F8FAFC", fontSize:20, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(geralData.totals.leads)}</div>
        </div>
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
        <ChannelTable
          title="Geral — Consolidado"
          titleColor="#F8FAFC"
          accentColor="#F8FAFC"
          data={geralData}
        />
        <ChannelTable
          title="Funil de Aplicação"
          titleColor={FUNNELS.aplicacao.color}
          accentColor={FUNNELS.aplicacao.color}
          data={aplicacaoData}
        />
        <ChannelTable
          title="Funil de Sessão Estratégica"
          titleColor={FUNNELS.sessao.color}
          accentColor={FUNNELS.sessao.color}
          data={sessaoData}
        />
        <ChannelTable
          title="Funil de Lead Magnet"
          titleColor={FUNNELS.leadmagnet.color}
          accentColor={FUNNELS.leadmagnet.color}
          data={leadmagnetData}
        />
      </div>
    </div>
  );
}

function DraggableCards({ summary, isPositive }) {
  const buildCards = () => [
    { id: "meta_mes", label: "Meta do Mês", value: formatBRL(summary.metaMes), color: "#94A3B8", sub: null },
    { id: "meta_d1", label: "Meta até D-1", value: formatBRL(summary.metaAteData), color: "#3B82F6", sub: `${summary.metaClientes} clientes` },
    { id: "realizado", label: "Realizado", value: formatBRL(summary.realizadoTotal), color: "#8B5CF6", sub: `${summary.realizadoClientes} clientes` },
    {
      id: "atingimento", label: "Atingimento (Real - Meta)",
      value: `${isPositive ? "+" : ""}${formatBRL(summary.atingimento)}`,
      color: isPositive ? "#10B981" : "#EF4444",
      sub: `${summary.pctAtingimento.toFixed(1)}% da meta até D-1`,
    },
  ];

  const [order, setOrder] = useState(["meta_mes", "meta_d1", "realizado", "atingimento"]);
  const [dragIdx, setDragIdx] = useState(null);
  const [overIdx, setOverIdx] = useState(null);

  const cards = buildCards();
  const orderedCards = order.map(id => cards.find(c => c.id === id)).filter(Boolean);

  const handleDragStart = (e, idx) => { setDragIdx(idx); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", idx); };
  const handleDragOver = (e, idx) => { e.preventDefault(); e.dataTransfer.dropEffect = "move"; if (idx !== overIdx) setOverIdx(idx); };
  const handleDrop = (e, idx) => {
    e.preventDefault();
    if (dragIdx !== null && dragIdx !== idx) {
      const newOrder = [...order];
      const [moved] = newOrder.splice(dragIdx, 1);
      newOrder.splice(idx, 0, moved);
      setOrder(newOrder);
    }
    setDragIdx(null); setOverIdx(null);
  };
  const handleDragEnd = () => { setDragIdx(null); setOverIdx(null); };

  return (
    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))", gap:12, marginBottom:24 }}>
      {orderedCards.map((card, i) => (
        <div key={card.id} draggable
          onDragStart={e => handleDragStart(e, i)}
          onDragOver={e => handleDragOver(e, i)}
          onDrop={e => handleDrop(e, i)}
          onDragEnd={handleDragEnd}
          style={{
            background:"#1E293B", borderRadius:12, padding:18, border:"1px solid #334155",
            position:"relative", overflow:"hidden", cursor:"grab",
            opacity: dragIdx === i ? 0.4 : 1,
            transform: overIdx === i && dragIdx !== i ? "scale(1.03)" : "scale(1)",
            outline: overIdx === i && dragIdx !== i ? "2px dashed #3B82F6" : "none",
            outlineOffset: -2, transition:"all 0.15s",
          }}>
          <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:card.color }}/>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
            <span style={{ color:"#64748B", fontSize:10, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>
              {card.label}
            </span>
            <span style={{ color:"#334155", fontSize:10, cursor:"grab" }}>⠿</span>
          </div>
          <div style={{ color:card.color, fontSize:22, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>
            {card.value}
          </div>
          {card.sub && (
            <div style={{ color:"#475569", fontSize:11, marginTop:4, fontFamily:"'DM Sans',sans-serif" }}>{card.sub}</div>
          )}
        </div>
      ))}
    </div>
  );
}

function SalesTrackingTab({ totalAum, digitalAum, mgmAum, selectedDay, dMinus1, realized, setRealized }) {
  const dailyTargets = useMemo(() => calcDailyTargets(totalAum), [totalAum]);
  const dailyDigitalTargets = useMemo(() => calcDailyTargets(digitalAum), [digitalAum]);
  const dailyMgmTargets = useMemo(() => calcDailyTargets(mgmAum), [mgmAum]);

  const updateRealized = (day, field, value) => {
    setRealized(prev => {
      const updated = { ...prev, [day]: { ...prev[day], [field]: value } };
      // Auto-compute totals
      const r = updated[day];
      updated[day].aum = (r.digitalAum || 0) + (r.mgmAum || 0);
      updated[day].clientes = (r.digitalCli || 0) + (r.mgmCli || 0);
      return updated;
    });
  };

  // Computed summaries (uses D-1)
  const summary = useMemo(() => {
    let metaMes = 0, metaAteData = 0, realizadoTotal = 0, realizadoClientes = 0, metaClientes = 0;
    for (let d = 1; d <= APRIL_DAYS; d++) {
      metaMes += dailyTargets[d].aum;
      if (d <= dMinus1) {
        metaAteData += dailyTargets[d].aum;
        metaClientes += dailyTargets[d].clientes;
      }
      realizadoTotal += realized[d].aum;
      realizadoClientes += realized[d].clientes;
    }
    const atingimento = realizadoTotal - metaAteData;
    const pctAtingimento = metaAteData > 0 ? (realizadoTotal / metaAteData) * 100 : 0;
    return { metaMes, metaAteData, realizadoTotal, atingimento, pctAtingimento, realizadoClientes, metaClientes };
  }, [dailyTargets, realized, dMinus1]);

  // Chart data for recharts
  const chartData = useMemo(() => {
    let accMeta = 0, accReal = 0;
    return Array.from({ length: APRIL_DAYS }, (_, i) => {
      const d = i + 1;
      accMeta += dailyTargets[d].aum;
      accReal += realized[d].aum;
      return {
        day: d,
        label: `${d.toString().padStart(2, "0")}/04`,
        metaAcum: accMeta,
        realAcum: accReal,
        metaDia: dailyTargets[d].aum,
        realDia: realized[d].aum,
      };
    });
  }, [dailyTargets, realized]);

  const inputNumStyle = {
    width:100, padding:"6px 8px", borderRadius:6, border:"1px solid #334155", background:"#0F172A",
    color:"#F8FAFC", fontSize:12, textAlign:"right", fontFamily:"'JetBrains Mono',monospace", outline:"none",
  };

  const isPositive = summary.atingimento >= 0;

  return (
    <div>
      {/* % Atingimento Hero */}
      {(() => {
        const pct = summary.pctAtingimento;
        const heroColor = pct >= 100 ? "#10B981" : pct >= 80 ? "#F59E0B" : "#EF4444";
        const circumference = 2 * Math.PI * 54;
        const strokeDash = (Math.min(pct, 100) / 100) * circumference;
        return (
          <div style={{
            background:"linear-gradient(135deg, #1E293B 0%, #0F172A 100%)", borderRadius:16, padding:28,
            marginBottom:20, border:`1px solid ${heroColor}33`,
            display:"flex", alignItems:"center", justifyContent:"center", gap:40, flexWrap:"wrap",
          }}>
            {/* Circular gauge */}
            <div style={{ position:"relative", width:130, height:130, flexShrink:0 }}>
              <svg viewBox="0 0 120 120" style={{ width:"100%", height:"100%", transform:"rotate(-90deg)" }}>
                <circle cx="60" cy="60" r="54" fill="none" stroke="#334155" strokeWidth="8" />
                <circle cx="60" cy="60" r="54" fill="none" stroke={heroColor} strokeWidth="8"
                  strokeDasharray={`${strokeDash} ${circumference}`}
                  strokeLinecap="round" style={{ transition:"stroke-dasharray 0.6s ease" }} />
              </svg>
              <div style={{
                position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
              }}>
                <span style={{ color:heroColor, fontSize:30, fontWeight:800, fontFamily:"'JetBrains Mono',monospace", lineHeight:1 }}>
                  {pct.toFixed(1)}%
                </span>
              </div>
            </div>
            <div style={{ textAlign:"center" }}>
              <div style={{ color:"#64748B", fontSize:11, textTransform:"uppercase", letterSpacing:2, fontFamily:"'DM Sans',sans-serif", marginBottom:8 }}>
                Atingimento da Meta
              </div>
              <div style={{ color:heroColor, fontSize:16, fontWeight:700, fontFamily:"'DM Sans',sans-serif", marginBottom:4 }}>
                {pct >= 100 ? "Acima da meta!" : pct >= 80 ? "Quase lá!" : "Abaixo da meta"}
              </div>
              <div style={{ color:"#94A3B8", fontSize:12, fontFamily:"'DM Sans',sans-serif" }}>
                {formatBRL(summary.realizadoTotal)} de {formatBRL(summary.metaAteData)} (até D-1)
              </div>
            </div>
          </div>
        );
      })()}

      {/* Draggable Summary Cards */}
      <DraggableCards summary={summary} isPositive={isPositive} />

      {/* Chart — Daily Meta (line) vs Realizado (bars) */}
      <div style={{ background:"#1E293B", borderRadius:12, padding:20, marginBottom:24 }}>
        <h3 style={{ margin:"0 0 16px", color:"#E2E8F0", fontSize:15, fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>
          Meta Diária vs Realizado Diário
        </h3>
        <div style={{ width:"100%", height:280 }}>
          <svg viewBox="0 0 920 270" style={{ width:"100%", height:"100%" }}>
            {(() => {
              const maxVal = Math.max(
                ...chartData.map(d => Math.max(d.metaDia, d.realDia)),
                1
              );
              const w = 870, h = 210, ml = 24, mt = 10;
              const barW = w / APRIL_DAYS;
              const yScale = (v) => mt + h - (v / maxVal) * h;

              const metaPath = chartData.map((d, i) =>
                `${i === 0 ? "M" : "L"}${ml + i * barW + barW / 2},${yScale(d.metaDia)}`
              ).join(" ");

              const gridLines = [0, 0.25, 0.5, 0.75, 1].map(pct => ({
                y: yScale(maxVal * pct),
                label: formatBRL(maxVal * pct),
              }));

              return (
                <>
                  {/* Grid */}
                  {gridLines.map((g, i) => (
                    <g key={i}>
                      <line x1={ml} y1={g.y} x2={ml + w} y2={g.y} stroke="#334155" strokeWidth={1} strokeDasharray="4,4" />
                      <text x={ml + w + 4} y={g.y + 3} fill="#475569" fontSize={7} fontFamily="JetBrains Mono">{g.label}</text>
                    </g>
                  ))}
                  {/* Weekend shading */}
                  {chartData.filter(d => isWeekendDay(d.day)).map(d => (
                    <rect key={`wk${d.day}`} x={ml + (d.day - 1) * barW} y={mt} width={barW} height={h} fill="#0F172A" opacity={0.35} />
                  ))}
                  {/* Current day marker */}
                  <line x1={ml + dMinus1 * barW} y1={mt} x2={ml + dMinus1 * barW} y2={mt + h} stroke="#F59E0B" strokeWidth={1.5} strokeDasharray="6,3" />
                  <text x={ml + dMinus1 * barW} y={mt + h + 14} fill="#F59E0B" fontSize={8} textAnchor="middle" fontFamily="DM Sans" fontWeight="600">D-1</text>
                  {/* Realizado bars */}
                  {chartData.filter(d => d.day <= dMinus1 && d.realDia > 0).map(d => {
                    const barH = (d.realDia / maxVal) * h;
                    const x = ml + (d.day - 1) * barW + barW * 0.15;
                    const bw = barW * 0.7;
                    const barColor = d.realDia >= d.metaDia ? "#10B981" : "#EF4444";
                    const barY = mt + h - barH;
                    return (
                      <g key={`bar${d.day}`}>
                        <rect x={x} y={barY} width={bw} height={barH} rx={3} fill={barColor} opacity={0.85} />
                        <text x={x + bw / 2} y={barY - 4} fill={barColor} fontSize={7} fontWeight={700}
                          textAnchor="middle" fontFamily="JetBrains Mono">{formatBRL(d.realDia)}</text>
                      </g>
                    );
                  })}
                  {/* Meta line */}
                  <path d={metaPath} fill="none" stroke="#3B82F6" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
                  {/* Meta dots */}
                  {chartData.map((d, i) => (
                    <circle key={`dot${d.day}`} cx={ml + i * barW + barW / 2} cy={yScale(d.metaDia)} r={2.5}
                      fill="#3B82F6" stroke="#1E293B" strokeWidth={1} />
                  ))}
                  {/* X axis labels */}
                  {chartData.map((d) => (
                    <text key={`x${d.day}`} x={ml + (d.day - 1) * barW + barW / 2} y={mt + h + 14}
                      fill={isWeekendDay(d.day) ? "#334155" : "#64748B"} fontSize={7} textAnchor="middle" fontFamily="JetBrains Mono">
                      {d.day}
                    </text>
                  ))}
                  {/* Legend */}
                  <line x1={ml} y1={mt + h + 28} x2={ml + 14} y2={mt + h + 28} stroke="#3B82F6" strokeWidth={2.5} strokeLinecap="round" />
                  <text x={ml + 18} y={mt + h + 31} fill="#94A3B8" fontSize={9} fontFamily="DM Sans">Meta Diária</text>
                  <rect x={ml + 100} y={mt + h + 25} width={12} height={8} rx={2} fill="#10B981" opacity={0.85} />
                  <text x={ml + 116} y={mt + h + 31} fill="#94A3B8" fontSize={9} fontFamily="DM Sans">Atingiu Meta</text>
                  <rect x={ml + 200} y={mt + h + 25} width={12} height={8} rx={2} fill="#EF4444" opacity={0.85} />
                  <text x={ml + 216} y={mt + h + 31} fill="#94A3B8" fontSize={9} fontFamily="DM Sans">Abaixo da Meta</text>
                  <line x1={ml + 320} y1={mt + h + 28} x2={ml + 334} y2={mt + h + 28} stroke="#F59E0B" strokeWidth={1.5} strokeDasharray="4,2" />
                  <text x={ml + 338} y={mt + h + 31} fill="#94A3B8" fontSize={9} fontFamily="DM Sans">Dia Atual (D-1)</text>
                </>
              );
            })()}
          </svg>
        </div>
      </div>

      {/* Chart — Daily Meta vs Realizado — CLIENTES */}
      <div style={{ background:"#1E293B", borderRadius:12, padding:20, marginBottom:24 }}>
        <h3 style={{ margin:"0 0 16px", color:"#E2E8F0", fontSize:15, fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>
          Meta Diária vs Realizado Diário — Clientes
        </h3>
        <div style={{ width:"100%", height:280 }}>
          <svg viewBox="0 0 920 270" style={{ width:"100%", height:"100%" }}>
            {(() => {
              const clientData = chartData.map(d => ({
                day: d.day,
                metaCli: dailyTargets[d.day].clientes,
                realCli: realized[d.day].clientes,
              }));
              const maxVal = Math.max(
                ...clientData.map(d => Math.max(d.metaCli, d.realCli)),
                1
              );
              const w = 870, h = 210, ml = 24, mt = 10;
              const barW = w / APRIL_DAYS;
              const yScale = (v) => mt + h - (v / maxVal) * h;

              const metaPath = clientData.map((d, i) =>
                `${i === 0 ? "M" : "L"}${ml + i * barW + barW / 2},${yScale(d.metaCli)}`
              ).join(" ");

              const gridLines = [0, 0.25, 0.5, 0.75, 1].map(pct => ({
                y: yScale(maxVal * pct),
                label: Math.round(maxVal * pct),
              }));

              return (
                <>
                  {/* Grid */}
                  {gridLines.map((g, i) => (
                    <g key={i}>
                      <line x1={ml} y1={g.y} x2={ml + w} y2={g.y} stroke="#334155" strokeWidth={1} strokeDasharray="4,4" />
                      <text x={ml + w + 4} y={g.y + 3} fill="#475569" fontSize={8} fontFamily="JetBrains Mono">{g.label}</text>
                    </g>
                  ))}
                  {/* Weekend shading */}
                  {clientData.filter(d => isWeekendDay(d.day)).map(d => (
                    <rect key={`wkc${d.day}`} x={ml + (d.day - 1) * barW} y={mt} width={barW} height={h} fill="#0F172A" opacity={0.35} />
                  ))}
                  {/* D-1 marker */}
                  <line x1={ml + dMinus1 * barW} y1={mt} x2={ml + dMinus1 * barW} y2={mt + h} stroke="#F59E0B" strokeWidth={1.5} strokeDasharray="6,3" />
                  <text x={ml + dMinus1 * barW} y={mt + h + 14} fill="#F59E0B" fontSize={8} textAnchor="middle" fontFamily="DM Sans" fontWeight="600">D-1</text>
                  {/* Realizado bars — green if >= meta, red if below */}
                  {clientData.filter(d => d.day <= dMinus1 && d.realCli > 0).map(d => {
                    const barH = (d.realCli / maxVal) * h;
                    const x = ml + (d.day - 1) * barW + barW * 0.15;
                    const bw = barW * 0.7;
                    const barColor = d.realCli >= d.metaCli ? "#10B981" : "#EF4444";
                    const barY = mt + h - barH;
                    return (
                      <g key={`cbar${d.day}`}>
                        <rect x={x} y={barY} width={bw} height={barH} rx={3} fill={barColor} opacity={0.85} />
                        <text x={x + bw / 2} y={barY - 4} fill={barColor} fontSize={8} fontWeight={700}
                          textAnchor="middle" fontFamily="JetBrains Mono">{d.realCli}</text>
                      </g>
                    );
                  })}
                  {/* Meta line */}
                  <path d={metaPath} fill="none" stroke="#3B82F6" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
                  {/* Meta dots */}
                  {clientData.map((d, i) => (
                    <circle key={`cdot${d.day}`} cx={ml + i * barW + barW / 2} cy={yScale(d.metaCli)} r={2.5}
                      fill="#3B82F6" stroke="#1E293B" strokeWidth={1} />
                  ))}
                  {/* X axis labels */}
                  {clientData.map((d) => (
                    <text key={`cx${d.day}`} x={ml + (d.day - 1) * barW + barW / 2} y={mt + h + 14}
                      fill={isWeekendDay(d.day) ? "#334155" : "#64748B"} fontSize={7} textAnchor="middle" fontFamily="JetBrains Mono">
                      {d.day}
                    </text>
                  ))}
                  {/* Legend */}
                  <line x1={ml} y1={mt + h + 28} x2={ml + 14} y2={mt + h + 28} stroke="#3B82F6" strokeWidth={2.5} strokeLinecap="round" />
                  <text x={ml + 18} y={mt + h + 31} fill="#94A3B8" fontSize={9} fontFamily="DM Sans">Meta Clientes</text>
                  <rect x={ml + 110} y={mt + h + 25} width={12} height={8} rx={2} fill="#10B981" opacity={0.85} />
                  <text x={ml + 126} y={mt + h + 31} fill="#94A3B8" fontSize={9} fontFamily="DM Sans">Atingiu Meta</text>
                  <rect x={ml + 210} y={mt + h + 25} width={12} height={8} rx={2} fill="#EF4444" opacity={0.85} />
                  <text x={ml + 226} y={mt + h + 31} fill="#94A3B8" fontSize={9} fontFamily="DM Sans">Abaixo da Meta</text>
                  <line x1={ml + 330} y1={mt + h + 28} x2={ml + 344} y2={mt + h + 28} stroke="#F59E0B" strokeWidth={1.5} strokeDasharray="4,2" />
                  <text x={ml + 348} y={mt + h + 31} fill="#94A3B8" fontSize={9} fontFamily="DM Sans">Dia Atual (D-1)</text>
                </>
              );
            })()}
          </svg>
        </div>
      </div>

      {/* Digital vs MGM Charts */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginTop:14, marginBottom:14 }}>
        <div style={{ background:"#1E293B", borderRadius:12, padding:16 }}>
          <h4 style={{ margin:"0 0 10px", color:"#3B82F6", fontSize:13, fontWeight:700, fontFamily:"'DM Sans',sans-serif" }}>💻 AuM Digital — Diário</h4>
          {(() => {
            const cW=460,cH=150,cml=50,cmr=8,cmt=15,cmb=22,cw=cW-cml-cmr,ch=cH-cmt-cmb;
            const barW=cw/APRIL_DAYS;
            const data = Array.from({length:APRIL_DAYS},(_,i)=>{const d=i+1; return {day:d,meta:dailyDigitalTargets[d]?.aum||0,real:realized[d]?.digitalAum||0};});
            const maxV = Math.max(...data.map(d=>Math.max(d.meta,d.real)))*1.2||1;
            return (
              <svg viewBox={`0 0 ${cW} ${cH}`} style={{width:"100%",height:150}}>
                {data.map(d=>(<rect key={`dm${d.day}`} x={cml+(d.day-1)*barW+1} y={cmt+ch-(d.meta/maxV)*ch} width={barW-2} height={(d.meta/maxV)*ch} rx={2} fill="#3B82F6" opacity={0.12}/>))}
                {data.filter(d=>d.real>0).map(d=>{const bH=(d.real/maxV)*ch;const c=d.real>=d.meta?"#10B981":"#EF4444";const bY=cmt+ch-bH;return(
                  <g key={`dr${d.day}`}><rect x={cml+(d.day-1)*barW+1} y={bY} width={barW-2} height={bH} rx={2} fill={c} opacity={0.8}/></g>
                );})}
                {[1,10,20,30].map(d=>(<text key={d} x={cml+(d-0.5)*barW} y={cmt+ch+14} fill="#475569" fontSize={7} textAnchor="middle" fontFamily="JetBrains Mono">{d}</text>))}
              </svg>
            );
          })()}
        </div>
        <div style={{ background:"#1E293B", borderRadius:12, padding:16 }}>
          <h4 style={{ margin:"0 0 10px", color:"#F97316", fontSize:13, fontWeight:700, fontFamily:"'DM Sans',sans-serif" }}>🤝 AuM Prospecção — Diário</h4>
          {(() => {
            const cW=460,cH=150,cml=50,cmr=8,cmt=15,cmb=22,cw=cW-cml-cmr,ch=cH-cmt-cmb;
            const barW=cw/APRIL_DAYS;
            const data = Array.from({length:APRIL_DAYS},(_,i)=>{const d=i+1; return {day:d,meta:dailyMgmTargets[d]?.aum||0,real:realized[d]?.mgmAum||0};});
            const maxV = Math.max(...data.map(d=>Math.max(d.meta,d.real)),1)*1.2;
            return (
              <svg viewBox={`0 0 ${cW} ${cH}`} style={{width:"100%",height:150}}>
                {data.map(d=>(<rect key={`mm${d.day}`} x={cml+(d.day-1)*barW+1} y={cmt+ch-(d.meta/maxV)*ch} width={barW-2} height={(d.meta/maxV)*ch} rx={2} fill="#F97316" opacity={0.12}/>))}
                {data.filter(d=>d.real>0).map(d=>{const bH=(d.real/maxV)*ch;const c=d.real>=d.meta?"#10B981":"#EF4444";const bY=cmt+ch-bH;return(
                  <g key={`mr${d.day}`}><rect x={cml+(d.day-1)*barW+1} y={bY} width={barW-2} height={bH} rx={2} fill={c} opacity={0.8}/></g>
                );})}
                {[1,10,20,30].map(d=>(<text key={d} x={cml+(d-0.5)*barW} y={cmt+ch+14} fill="#475569" fontSize={7} textAnchor="middle" fontFamily="JetBrains Mono">{d}</text>))}
              </svg>
            );
          })()}
        </div>
      </div>

      {/* Editable Daily Table */}
      <div style={{ background:"#1E293B", borderRadius:12, overflow:"hidden" }}>
        <div style={{ padding:"14px 20px", borderBottom:"1px solid #334155", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <h3 style={{ margin:0, color:"#E2E8F0", fontSize:15, fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>
            Registro Diário
          </h3>
          <span style={{ color:"#475569", fontSize:11, fontFamily:"'DM Sans',sans-serif" }}>
            Preencha o AuM e clientes realizados por dia
          </span>
        </div>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12, fontFamily:"'DM Sans',sans-serif" }}>
            <thead>
              <tr style={{ background:"#0F172A" }}>
                <th style={{ padding:"10px 12px", color:"#94A3B8", textAlign:"left", fontWeight:600, position:"sticky", left:0, background:"#0F172A", zIndex:2, minWidth:80 }}>Dia</th>
                <th style={{ padding:"10px 8px", color:"#3B82F6", textAlign:"right", fontWeight:600, minWidth:100, fontSize:10 }}>Meta AuM</th>
                <th colSpan={2} style={{ padding:"10px 8px", color:"#3B82F6", textAlign:"center", fontWeight:700, minWidth:200, fontSize:10, borderLeft:"2px solid #334155" }}>💻 Digital</th>
                <th colSpan={2} style={{ padding:"10px 8px", color:"#F97316", textAlign:"center", fontWeight:700, minWidth:200, fontSize:10, borderLeft:"2px solid #334155" }}>🤝 Prospecção</th>
                <th style={{ padding:"10px 8px", color:"#10B981", textAlign:"right", fontWeight:600, minWidth:100, fontSize:10, borderLeft:"2px solid #334155" }}>Total AuM</th>
                <th style={{ padding:"10px 8px", color:"#10B981", textAlign:"right", fontWeight:600, minWidth:70, fontSize:10 }}>Total Cli</th>
              </tr>
              <tr style={{ background:"#0F172A" }}>
                <th style={{ position:"sticky", left:0, background:"#0F172A", zIndex:2 }}></th>
                <th></th>
                <th style={{ padding:"4px 8px", color:"#64748B", textAlign:"right", fontSize:9, borderLeft:"2px solid #334155" }}>AuM</th>
                <th style={{ padding:"4px 8px", color:"#64748B", textAlign:"right", fontSize:9 }}>Cli</th>
                <th style={{ padding:"4px 8px", color:"#64748B", textAlign:"right", fontSize:9, borderLeft:"2px solid #334155" }}>AuM</th>
                <th style={{ padding:"4px 8px", color:"#64748B", textAlign:"right", fontSize:9 }}>Cli</th>
                <th style={{ borderLeft:"2px solid #334155" }}></th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: APRIL_DAYS }, (_, i) => i + 1).map(d => {
                const target = dailyTargets[d];
                const real = realized[d];
                const totalRealAum = (real.digitalAum || 0) + (real.mgmAum || 0);
                const totalRealCli = (real.digitalCli || 0) + (real.mgmCli || 0);
                const isSunday = new Date(2026, 3, d).getDay() === 0;
                const isSaturday = new Date(2026, 3, d).getDay() === 6;
                const isPast = d <= dMinus1;
                const isWeekStart = WEEKS.some(w => w.days[0] === d);

                const inp = (field, val, color) => (
                  <input type="text" value={val > 0 ? val.toLocaleString("pt-BR") : ""} placeholder="0"
                    onChange={e => { const raw = e.target.value.replace(/\D/g, ""); updateRealized(d, field, Number(raw) || 0); }}
                    style={{ ...inputNumStyle, width:90, borderColor: val > 0 ? color + "44" : "#334155" }}
                    onFocus={e => e.target.style.borderColor=color} onBlur={e => e.target.style.borderColor = val > 0 ? color+"44" : "#334155"} />
                );
                const inpN = (field, val, color) => (
                  <input type="number" min={0} value={val || ""} placeholder="0"
                    onChange={e => updateRealized(d, field, Math.max(0, Number(e.target.value) || 0))}
                    style={{ ...inputNumStyle, width:55, borderColor: val > 0 ? color + "44" : "#334155" }}
                    onFocus={e => e.target.style.borderColor=color} onBlur={e => e.target.style.borderColor = val > 0 ? color+"44" : "#334155"} />
                );

                return (
                  <tr key={d} style={{
                    background: isSunday ? "#7F1D1D08" : isSaturday ? "#0F172A44" : "transparent",
                    borderTop: isWeekStart ? "2px solid #334155" : undefined,
                  }}>
                    <td style={{ padding:"8px 10px", fontWeight:600, color: isSunday ? "#EF4444" : isSaturday ? "#F59E0B" : "#CBD5E1", position:"sticky", left:0, zIndex:1, background: isSunday ? "#1a1520" : isSaturday ? "#192033" : "#1E293B", fontSize:11 }}>
                      {d.toString().padStart(2,"0")}/04 <span style={{ color:"#475569", fontSize:10 }}>{DAY_NAMES_APR[d]}</span>
                    </td>
                    <td style={{ padding:"6px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#3B82F6", fontWeight:500, fontSize:11 }}>
                      {target.aum === 0 ? "—" : formatBRL(target.aum)}
                    </td>
                    <td style={{ padding:"3px 4px", textAlign:"right", borderLeft:"2px solid #33415544" }}>{inp("digitalAum", real.digitalAum || 0, "#3B82F6")}</td>
                    <td style={{ padding:"3px 4px", textAlign:"right" }}>{inpN("digitalCli", real.digitalCli || 0, "#3B82F6")}</td>
                    <td style={{ padding:"3px 4px", textAlign:"right", borderLeft:"2px solid #33415544" }}>{inp("mgmAum", real.mgmAum || 0, "#F97316")}</td>
                    <td style={{ padding:"3px 4px", textAlign:"right" }}>{inpN("mgmCli", real.mgmCli || 0, "#F97316")}</td>
                    <td style={{ padding:"6px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:12, color: totalRealAum > 0 ? "#10B981" : "#334155", borderLeft:"2px solid #33415544" }}>
                      {totalRealAum > 0 ? formatBRL(totalRealAum) : "—"}
                    </td>
                    <td style={{ padding:"6px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", fontWeight:600, fontSize:12, color: totalRealCli > 0 ? "#10B981" : "#334155" }}>
                      {totalRealCli > 0 ? totalRealCli : "—"}
                    </td>
                  </tr>
                );
              })}
              {/* Totals */}
              <tr style={{ background:"#0F172A", borderTop:"2px solid #334155" }}>
                <td style={{ padding:"10px 12px", color:"#F8FAFC", fontWeight:700, position:"sticky", left:0, background:"#0F172A", zIndex:1 }}>TOTAL</td>
                <td style={{ padding:"10px 12px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#3B82F6", fontWeight:700 }}>
                  {formatBRL(summary.metaMes)}
                </td>
                <td style={{ padding:"10px 12px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#8B5CF6", fontWeight:700 }}>
                  {formatBRL(summary.realizadoTotal)}
                </td>
                <td style={{ padding:"10px 12px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#3B82F6", fontWeight:700 }}>
                  {summary.metaClientes}
                </td>
                <td style={{ padding:"10px 12px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#8B5CF6", fontWeight:700 }}>
                  {summary.realizadoClientes}
                </td>
                <td style={{ padding:"10px 12px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#F59E0B", fontWeight:700 }}>
                  {summary.realizadoClientes > 0 ? `R$ ${Math.round(summary.realizadoTotal / summary.realizadoClientes / 1000).toLocaleString("pt-BR")}` : "—"}
                </td>
                <td style={{
                  padding:"10px 12px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", fontWeight:700,
                  color: isPositive ? "#10B981" : "#EF4444",
                }}>
                  {`${isPositive ? "+" : ""}${formatBRL(summary.atingimento)}`}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function LeadsTrackingTab({ totalAum, digitalAum, mgmAum, funnelProportions, selectedDay, dMinus1, realized, setRealized }) {
  const funnelKeys = ["aplicacao", "sessao", "leadmagnet", "mgm"];
  const digitalKeys = ["aplicacao", "sessao", "leadmagnet"];
  const F = (fk) => FUNNELS[fk] || FUNNELS_DISPLAY[fk] || { name: fk, color: "#F97316" };

  // Daily lead targets per funnel
  const dailyLeadTargets = useMemo(() => {
    const days = {};
    for (let d = 1; d <= APRIL_DAYS; d++) {
      days[d] = {};
      funnelKeys.forEach(fk => { days[d][fk] = 0; });
    }
    digitalKeys.forEach(fk => {
      const funnelAum = (digitalAum || totalAum) * (funnelProportions[fk] || 0);
      const totalLeads = leadsFromAumWeighted(fk, funnelAum);
      const baseDaily = totalLeads / WEIGHTED_DAYS_TOTAL;
      for (let d = 1; d <= APRIL_DAYS; d++) {
        days[d][fk] = isWeekendDay(d) ? baseDaily * 0.5 : baseDaily;
      }
    });
    // MGM targets
    const mgmRates = _M.funnels?.mgm || { vendas:0.23, ticket:1100000 };
    const mgmTotalLeads = mgmRates.ticket > 0 && mgmRates.vendas > 0 ? (mgmAum || 0) / (mgmRates.vendas * mgmRates.ticket) : 0;
    const mgmBaseDaily = mgmTotalLeads / WEIGHTED_DAYS_TOTAL;
    for (let d = 1; d <= APRIL_DAYS; d++) {
      days[d].mgm = isWeekendDay(d) ? mgmBaseDaily * 0.5 : mgmBaseDaily;
    }
    return days;
  }, [totalAum, digitalAum, mgmAum, funnelProportions]);

  // Monthly targets per funnel
  const monthlyTargets = useMemo(() => {
    const result = {};
    digitalKeys.forEach(fk => {
      const funnelAum = (digitalAum || totalAum) * (funnelProportions[fk] || 0);
      result[fk] = leadsFromAumWeighted(fk, funnelAum);
    });
    // MGM
    const mgmRates = _M.funnels?.mgm || { vendas:0.23, ticket:1100000 };
    result.mgm = mgmRates.ticket > 0 && mgmRates.vendas > 0 ? (mgmAum || 0) / (mgmRates.vendas * mgmRates.ticket) : 0;
    result.total = funnelKeys.reduce((a, fk) => a + (result[fk] || 0), 0);
    return result;
  }, [totalAum, digitalAum, mgmAum, funnelProportions]);

  const updateRealized = (day, funnel, value) => {
    setRealized(prev => ({ ...prev, [day]: { ...prev[day], [funnel]: value } }));
  };

  // Summaries per funnel
  const summaries = useMemo(() => {
    const result = {};
    funnelKeys.forEach(fk => {
      let metaMes = 0, metaD1 = 0, realTotal = 0;
      for (let d = 1; d <= APRIL_DAYS; d++) {
        metaMes += dailyLeadTargets[d][fk];
        if (d <= dMinus1) metaD1 += dailyLeadTargets[d][fk];
        realTotal += (realized[d]?.[fk] || 0);
      }
      const atingimento = realTotal - metaD1;
      const pct = metaD1 > 0 ? (realTotal / metaD1) * 100 : 0;
      result[fk] = { metaMes, metaD1, realTotal, atingimento, pct };
    });
    // Totals
    let tMetaMes = 0, tMetaD1 = 0, tReal = 0;
    funnelKeys.forEach(fk => { tMetaMes += result[fk].metaMes; tMetaD1 += result[fk].metaD1; tReal += result[fk].realTotal; });
    result.total = { metaMes: tMetaMes, metaD1: tMetaD1, realTotal: tReal, atingimento: tReal - tMetaD1, pct: tMetaD1 > 0 ? (tReal / tMetaD1) * 100 : 0 };
    return result;
  }, [dailyLeadTargets, realized, dMinus1]);

  const [activeChart, setActiveChart] = useState("total");

  const inputStyle = {
    width:60, padding:"5px 6px", borderRadius:6, border:"1px solid #334155", background:"#0F172A",
    color:"#F8FAFC", fontSize:12, textAlign:"right", fontFamily:"'JetBrains Mono',monospace", outline:"none",
  };

  // Render chart for a given funnel or total
  const renderChart = (fk) => {
    const chartData = Array.from({ length: APRIL_DAYS }, (_, i) => {
      const d = i + 1;
      const meta = fk === "total"
        ? funnelKeys.reduce((a, k) => a + dailyLeadTargets[d][k], 0)
        : dailyLeadTargets[d][fk];
      const real = fk === "total"
        ? funnelKeys.reduce((a, k) => a + realized[d][k], 0)
        : realized[d][fk];
      return { day: d, meta, real };
    });

    const maxVal = Math.max(...chartData.map(d => Math.max(d.meta, d.real)), 1);
    const w = 870, h = 200, ml = 24, mt = 10;
    const barW = w / APRIL_DAYS;
    const yScale = (v) => mt + h - (v / maxVal) * h;
    const metaPath = chartData.map((d, i) => `${i === 0 ? "M" : "L"}${ml + i * barW + barW / 2},${yScale(d.meta)}`).join(" ");
    const color = fk === "total" ? "#F8FAFC" : F(fk).color;

    return (
      <svg viewBox="0 0 920 260" style={{ width:"100%", height:"100%" }}>
        {/* Grid */}
        {[0, 0.25, 0.5, 0.75, 1].map((pct, i) => (
          <g key={i}>
            <line x1={ml} y1={yScale(maxVal * pct)} x2={ml + w} y2={yScale(maxVal * pct)} stroke="#334155" strokeWidth={1} strokeDasharray="4,4" />
            <text x={ml + w + 4} y={yScale(maxVal * pct) + 3} fill="#475569" fontSize={7} fontFamily="JetBrains Mono">{Math.round(maxVal * pct)}</text>
          </g>
        ))}
        {/* Weekends */}
        {chartData.filter(d => isWeekendDay(d.day)).map(d => (
          <rect key={`wk${d.day}`} x={ml + (d.day - 1) * barW} y={mt} width={barW} height={h} fill="#0F172A" opacity={0.35} />
        ))}
        {/* D-1 marker */}
        <line x1={ml + dMinus1 * barW} y1={mt} x2={ml + dMinus1 * barW} y2={mt + h} stroke="#F59E0B" strokeWidth={1.5} strokeDasharray="6,3" />
        <text x={ml + dMinus1 * barW} y={mt + h + 14} fill="#F59E0B" fontSize={8} textAnchor="middle" fontFamily="DM Sans" fontWeight="600">D-1</text>
        {/* Bars */}
        {chartData.filter(d => d.day <= dMinus1 && d.real > 0).map(d => {
          const barH = (d.real / maxVal) * h;
          const x = ml + (d.day - 1) * barW + barW * 0.15;
          const bw = barW * 0.7;
          const barColor = d.real >= d.meta ? "#10B981" : "#EF4444";
          const barY = mt + h - barH;
          return (
            <g key={`b${d.day}`}>
              <rect x={x} y={barY} width={bw} height={barH} rx={3} fill={barColor} opacity={0.85} />
              <text x={x + bw / 2} y={barY - 4} fill={barColor} fontSize={8} fontWeight={700}
                textAnchor="middle" fontFamily="JetBrains Mono">{Math.round(d.real)}</text>
            </g>
          );
        })}
        {/* Meta line */}
        <path d={metaPath} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        {chartData.map((d, i) => (
          <circle key={`dot${d.day}`} cx={ml + i * barW + barW / 2} cy={yScale(d.meta)} r={2.5} fill={color} stroke="#1E293B" strokeWidth={1} />
        ))}
        {/* X labels */}
        {chartData.map(d => (
          <text key={`x${d.day}`} x={ml + (d.day - 1) * barW + barW / 2} y={mt + h + 14} fill={isWeekendDay(d.day) ? "#334155" : "#64748B"} fontSize={7} textAnchor="middle" fontFamily="JetBrains Mono">{d.day}</text>
        ))}
        {/* Legend */}
        <line x1={ml} y1={mt + h + 28} x2={ml + 14} y2={mt + h + 28} stroke={color} strokeWidth={2.5} strokeLinecap="round" />
        <text x={ml + 18} y={mt + h + 31} fill="#94A3B8" fontSize={9} fontFamily="DM Sans">Meta Leads</text>
        <rect x={ml + 100} y={mt + h + 25} width={12} height={8} rx={2} fill="#10B981" opacity={0.85} />
        <text x={ml + 116} y={mt + h + 31} fill="#94A3B8" fontSize={9} fontFamily="DM Sans">Atingiu</text>
        <rect x={ml + 170} y={mt + h + 25} width={12} height={8} rx={2} fill="#EF4444" opacity={0.85} />
        <text x={ml + 186} y={mt + h + 31} fill="#94A3B8" fontSize={9} fontFamily="DM Sans">Abaixo</text>
      </svg>
    );
  };

  return (
    <div>
      {/* Summary Cards per Funnel */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(250px, 1fr))", gap:12, marginBottom:24 }}>
        {[
          { key: "total", label: "Total Geral", color: "#F8FAFC" },
          ...funnelKeys.map(fk => ({ key: fk, label: F(fk).name, color: F(fk).color })),
        ].map(item => {
          const s = summaries[item.key];
          const pos = s.atingimento >= 0;
          return (
            <div key={item.key} style={{
              background:"#1E293B", borderRadius:12, padding:16, border:"1px solid #334155",
              position:"relative", overflow:"hidden",
            }}>
              <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:item.color }}/>
              <div style={{ color:item.color, fontSize:13, fontWeight:700, fontFamily:"'DM Sans',sans-serif", marginBottom:12 }}>{item.label}</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                <div>
                  <div style={{ color:"#64748B", fontSize:9, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>Meta Mês</div>
                  <div style={{ color:"#94A3B8", fontSize:16, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(s.metaMes)}</div>
                </div>
                <div>
                  <div style={{ color:"#64748B", fontSize:9, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>Meta D-1</div>
                  <div style={{ color:"#3B82F6", fontSize:16, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(s.metaD1)}</div>
                </div>
                <div>
                  <div style={{ color:"#64748B", fontSize:9, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>Realizado</div>
                  <div style={{ color:item.color, fontSize:16, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(s.realTotal)}</div>
                </div>
                <div>
                  <div style={{ color:"#64748B", fontSize:9, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>Atingimento</div>
                  <div style={{ color: pos ? "#10B981" : "#EF4444", fontSize:16, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>
                    {s.pct.toFixed(1)}%
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart Selector + Chart */}
      <div style={{ background:"#1E293B", borderRadius:12, padding:20, marginBottom:24 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16, flexWrap:"wrap" }}>
          <h3 style={{ margin:0, color:"#E2E8F0", fontSize:15, fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>
            Meta vs Realizado — Leads por Dia
          </h3>
          <div style={{ display:"flex", gap:4, marginLeft:"auto", background:"#0F172A", borderRadius:8, padding:3 }}>
            {[
              { id: "total", label: "Total", color: "#F8FAFC" },
              ...funnelKeys.map(fk => ({ id: fk, label: F(fk).name, color: F(fk).color })),
            ].map(opt => (
              <button key={opt.id} onClick={() => setActiveChart(opt.id)} style={{
                padding:"6px 14px", borderRadius:6, border:"none", cursor:"pointer", fontSize:12,
                fontFamily:"'DM Sans',sans-serif", fontWeight:600, transition:"all 0.15s",
                background: activeChart === opt.id ? "#1E293B" : "transparent",
                color: activeChart === opt.id ? opt.color : "#64748B",
              }}>{opt.label}</button>
            ))}
          </div>
        </div>
        <div style={{ width:"100%", height:260 }}>
          {renderChart(activeChart)}
        </div>
      </div>

      {/* Editable Daily Table */}
      <div style={{ background:"#1E293B", borderRadius:12, overflow:"hidden" }}>
        <div style={{ padding:"14px 20px", borderBottom:"1px solid #334155", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <h3 style={{ margin:0, color:"#E2E8F0", fontSize:15, fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>Registro Diário de Leads</h3>
          <span style={{ color:"#475569", fontSize:11, fontFamily:"'DM Sans',sans-serif" }}>Preencha os leads realizados por dia e funil</span>
        </div>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12, fontFamily:"'DM Sans',sans-serif" }}>
            <thead>
              <tr style={{ background:"#0F172A" }}>
                <th style={{ padding:"10px 12px", color:"#94A3B8", textAlign:"left", fontWeight:600, position:"sticky", left:0, background:"#0F172A", zIndex:2, minWidth:80 }}>Dia</th>
                {funnelKeys.map(fk => (
                  <th key={`m${fk}`} colSpan={1} style={{ padding:"10px 8px", color:F(fk).color, textAlign:"right", fontWeight:600, minWidth:80, fontSize:10, textTransform:"uppercase", letterSpacing:0.5 }}>
                    Meta {F(fk).name.split(" ")[0]}
                  </th>
                ))}
                {funnelKeys.map(fk => (
                  <th key={`r${fk}`} colSpan={1} style={{ padding:"10px 8px", color:F(fk).color, textAlign:"right", fontWeight:600, minWidth:90, fontSize:10, borderLeft: fk === "aplicacao" ? "2px solid #334155" : undefined }}>
                    Real. {F(fk).name.split(" ")[0]}
                  </th>
                ))}
                <th style={{ padding:"10px 8px", color:"#F8FAFC", textAlign:"right", fontWeight:700, minWidth:70, borderLeft:"2px solid #334155" }}>Meta Total</th>
                <th style={{ padding:"10px 8px", color:"#F8FAFC", textAlign:"right", fontWeight:700, minWidth:70 }}>Real. Total</th>
                <th style={{ padding:"10px 8px", color:"#10B981", textAlign:"right", fontWeight:600, minWidth:60 }}>Var.</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: APRIL_DAYS }, (_, i) => i + 1).map(d => {
                const isSun = new Date(2026, 3, d).getDay() === 0;
                const isSat = new Date(2026, 3, d).getDay() === 6;
                const isPast = d <= dMinus1;
                const isWeekStart = WEEKS.some(w => w.days[0] === d);
                const metaTotal = funnelKeys.reduce((a, fk) => a + dailyLeadTargets[d][fk], 0);
                const realTotal = funnelKeys.reduce((a, fk) => a + realized[d][fk], 0);
                const varDia = realTotal - metaTotal;

                return (
                  <tr key={d} style={{
                    background: isSun ? "#7F1D1D08" : isSat ? "#0F172A44" : !isPast ? "#0F172A22" : "transparent",
                    borderTop: isWeekStart ? "2px solid #334155" : undefined,
                    opacity: !isPast ? 0.45 : 1,
                  }}>
                    <td style={{
                      padding:"7px 12px", fontWeight:600,
                      color: isSun ? "#EF4444" : isSat ? "#F59E0B" : "#CBD5E1",
                      position:"sticky", left:0, zIndex:1,
                      background: isSun ? "#1a1520" : isSat ? "#192033" : "#1E293B",
                    }}>
                      {d.toString().padStart(2,"0")}/04 <span style={{ color:"#475569", fontSize:10 }}>{DAY_NAMES_APR[d]}</span>
                    </td>
                    {funnelKeys.map(fk => (
                      <td key={`m${fk}`} style={{ padding:"7px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:F(fk).color, fontWeight:500, opacity:0.7, fontSize:11 }}>
                        {dailyLeadTargets[d][fk].toFixed(1)}
                      </td>
                    ))}
                    {funnelKeys.map(fk => (
                      <td key={`r${fk}`} style={{ padding:"3px 4px", textAlign:"right", borderLeft: fk === "aplicacao" ? "2px solid #334155" : undefined }}>
                        {isPast ? (
                          <input type="number" min={0}
                            value={realized[d][fk] || ""}
                            placeholder="0"
                            onChange={e => updateRealized(d, fk, Math.max(0, Number(e.target.value) || 0))}
                            style={{ ...inputStyle, borderColor: realized[d][fk] > 0 ? F(fk).color + "44" : "#334155" }}
                            onFocus={e => e.target.style.borderColor = F(fk).color}
                            onBlur={e => e.target.style.borderColor = realized[d][fk] > 0 ? F(fk).color + "44" : "#334155"}
                          />
                        ) : (
                          <span style={{ color:"#334155", fontFamily:"'JetBrains Mono',monospace", fontSize:11 }}>—</span>
                        )}
                      </td>
                    ))}
                    <td style={{ padding:"7px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#94A3B8", fontWeight:600, fontSize:11, borderLeft:"2px solid #334155" }}>
                      {metaTotal.toFixed(1)}
                    </td>
                    <td style={{ padding:"7px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#F8FAFC", fontWeight:600, fontSize:11 }}>
                      {isPast ? (realTotal > 0 ? realTotal : "—") : "—"}
                    </td>
                    <td style={{
                      padding:"7px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", fontSize:11, fontWeight:600,
                      color: !isPast || realTotal === 0 ? "#334155" : varDia >= 0 ? "#10B981" : "#EF4444",
                    }}>
                      {!isPast || realTotal === 0 ? "—" : `${varDia >= 0 ? "+" : ""}${Math.round(varDia)}`}
                    </td>
                  </tr>
                );
              })}
              {/* Totals */}
              <tr style={{ background:"#0F172A", borderTop:"2px solid #334155" }}>
                <td style={{ padding:"10px 12px", color:"#F8FAFC", fontWeight:700, position:"sticky", left:0, background:"#0F172A", zIndex:1 }}>TOTAL</td>
                {funnelKeys.map(fk => {
                  let t = 0; for (let d = 1; d <= APRIL_DAYS; d++) t += dailyLeadTargets[d][fk];
                  return <td key={`tm${fk}`} style={{ padding:"10px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:F(fk).color, fontWeight:700 }}>{formatNum(t)}</td>;
                })}
                {funnelKeys.map(fk => {
                  let t = 0; for (let d = 1; d <= APRIL_DAYS; d++) t += realized[d][fk];
                  return <td key={`tr${fk}`} style={{ padding:"10px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:F(fk).color, fontWeight:700, borderLeft: fk === "aplicacao" ? "2px solid #334155" : undefined }}>{formatNum(t)}</td>;
                })}
                <td style={{ padding:"10px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#94A3B8", fontWeight:700, borderLeft:"2px solid #334155" }}>{formatNum(summaries.total.metaMes)}</td>
                <td style={{ padding:"10px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", color:"#F8FAFC", fontWeight:700 }}>{formatNum(summaries.total.realTotal)}</td>
                <td style={{
                  padding:"10px 8px", textAlign:"right", fontFamily:"'JetBrains Mono',monospace", fontWeight:700,
                  color: summaries.total.atingimento >= 0 ? "#10B981" : "#EF4444",
                }}>
                  {`${summaries.total.atingimento >= 0 ? "+" : ""}${formatNum(summaries.total.atingimento)}`}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function FunisTab({ totalAum, funnelProportions, selectedDay, dMinus1, salesRealized, leadsRealized, funnelReal, setFunnelReal }) {
  const funnelKeys = ["aplicacao", "sessao", "leadmagnet"];
  const allKeys = ["total", ...funnelKeys];

  const updateFunnelReal = (fk, field, value) => {
    setFunnelReal(prev => ({ ...prev, [fk]: { ...prev[fk], [field]: value } }));
  };

  const dailyLeadTargets = useMemo(() => {
    const days = {};
    for (let d = 1; d <= APRIL_DAYS; d++) { days[d] = {}; funnelKeys.forEach(fk => { days[d][fk] = 0; }); }
    funnelKeys.forEach(fk => {
      const funnelAum = totalAum * funnelProportions[fk];
      const totalLeads = leadsFromAumWeighted(fk, funnelAum);
      const baseDaily = totalLeads / WEIGHTED_DAYS_TOTAL;
      for (let d = 1; d <= APRIL_DAYS; d++) days[d][fk] = isWeekendDay(d) ? baseDaily * 0.5 : baseDaily;
    });
    return days;
  }, [totalAum, funnelProportions]);

  const dailyAumTargets = useMemo(() => calcDailyTargets(totalAum), [totalAum]);

  const funnelMetrics = useMemo(() => {
    const result = {};

    // Per-funnel metrics
    funnelKeys.forEach(fk => {
      const funnel = FUNNELS[fk];
      let metaLeads = 0;
      for (let d = 1; d <= dMinus1; d++) metaLeads += dailyLeadTargets[d][fk];
      let weightedRm = 0;
      Object.entries(funnel.channelProps).forEach(([ch, prop]) => { weightedRm += prop * getRmRate(fk, ch); });
      const metaContato = metaLeads * 0.45;
      const metaRM = metaLeads * weightedRm;
      const metaRR = metaRM * funnel.rates.rr;
      const metaNoShow = metaRM * 0.30;
      const metaVendas = metaRR * funnel.rates.vendas;
      const metaAuM = metaVendas * TICKET_MEDIO;
      let realLeads = 0;
      for (let d = 1; d <= dMinus1; d++) realLeads += leadsRealized[d][fk];
      const fr = funnelReal[fk];
      result[fk] = { metaLeads, metaContato, metaRM, metaRR, metaNoShow, metaVendas, metaAuM, realLeads,
        realContato: fr.contato, realRM: fr.rm, realRR: fr.rr, realNoShow: fr.noshow };
    });

    // Geral: independent editable fields + auto from sales/leads
    let gMetaLeads = 0, gRealLeads = 0, gMetaContato = 0, gMetaRM = 0, gMetaRR = 0, gMetaNoShow = 0, gMetaVendas = 0, gMetaAuM = 0;
    funnelKeys.forEach(fk => {
      gMetaLeads += result[fk].metaLeads; gRealLeads += result[fk].realLeads;
      gMetaContato += result[fk].metaContato; gMetaRM += result[fk].metaRM;
      gMetaRR += result[fk].metaRR; gMetaNoShow += result[fk].metaNoShow;
      gMetaVendas += result[fk].metaVendas; gMetaAuM += result[fk].metaAuM;
    });

    let salesRealAuM = 0, salesRealCli = 0;
    let metaAuMCons = 0, metaCliCons = 0;
    for (let d = 1; d <= dMinus1; d++) {
      salesRealAuM += salesRealized[d].aum; salesRealCli += salesRealized[d].clientes;
      metaAuMCons += dailyAumTargets[d].aum; metaCliCons += dailyAumTargets[d].clientes;
    }

    const gfr = funnelReal.total;
    result.total = {
      metaLeads: gMetaLeads, metaContato: gMetaContato, metaRM: gMetaRM, metaRR: gMetaRR,
      metaNoShow: gMetaNoShow, metaVendas: metaCliCons, metaAuM: metaAuMCons,
      realLeads: gRealLeads, realContato: gfr.contato, realRM: gfr.rm, realRR: gfr.rr, realNoShow: gfr.noshow,
      realVendas: salesRealCli, realAuM: salesRealAuM,
    };

    // Compute derived fields for all
    allKeys.forEach(key => {
      const m = result[key];
      const isG = key === "total";
      if (!isG) { m.realVendas = 0; m.realAuM = 0; }
      m.txContato = m.realLeads > 0 ? (m.realContato / m.realLeads) * 100 : 0;
      m.metaTxContato = m.metaLeads > 0 ? (m.metaContato / m.metaLeads) * 100 : 0;
      m.txAgendamento = m.realLeads > 0 ? (m.realRM / m.realLeads) * 100 : 0;
      m.metaTxAgendamento = m.metaLeads > 0 ? (m.metaRM / m.metaLeads) * 100 : 0;
      m.txNoShow = m.realRM > 0 ? (m.realNoShow / m.realRM) * 100 : 0;
      m.metaTxNoShow = m.metaRM > 0 ? (m.metaNoShow / m.metaRM) * 100 : 0;
      m.txConvRR = m.realRR > 0 ? (m.realVendas / m.realRR) * 100 : 0;
      m.metaTxConvRR = m.metaRR > 0 ? (m.metaVendas / m.metaRR) * 100 : 0;
      m.txConvLeads = m.realLeads > 0 ? (m.realVendas / m.realLeads) * 100 : 0;
      m.metaTxConvLeads = m.metaLeads > 0 ? (m.metaVendas / m.metaLeads) * 100 : 0;
      m.metaPL = m.metaVendas > 0 ? m.metaAuM / m.metaVendas : 0;
      m.realPL = m.realVendas > 0 ? m.realAuM / m.realVendas : 0;
    });

    return result;
  }, [dailyLeadTargets, dailyAumTargets, dMinus1, leadsRealized, salesRealized, funnelReal]);


  const [activeView, setActiveView] = useState("total");
  const [expandedRates, setExpandedRates] = useState({});
  const toggleRate = (id) => setExpandedRates(prev => ({ ...prev, [id]: !prev[id] }));

  const renderFunnel = (fk) => {
    const m = funnelMetrics[fk];
    const color = fk === "total" ? "#8B5CF6" : FUNNELS[fk].color;

    const pctColor = (p) => p >= 100 ? "#10B981" : p >= 70 ? "#F59E0B" : "#EF4444";
    const pctV = (r, mt) => mt > 0 ? (r / mt) * 100 : 0;
    const diffColor = (v) => v >= 0 ? "#10B981" : "#EF4444";
    const fmtDiff = (v, isCur) => isCur ? `${v >= 0 ? "+" : ""}${formatBRL(v)}` : `${v >= 0 ? "+" : ""}${formatNum(v)}`;

    const inputSt = {
      width:90, padding:"7px 10px", borderRadius:8, border:`1px solid ${color}33`,
      background:"#0F172A", color:"#F8FAFC", fontSize:14, textAlign:"right",
      fontFamily:"'JetBrains Mono',monospace", outline:"none", transition:"border-color 0.2s",
    };
    const editInput = (field) => (
      <input type="number" min={0} value={funnelReal[fk][field] || ""} placeholder="0"
        onChange={e => updateFunnelReal(fk, field, Math.max(0, Number(e.target.value) || 0))}
        style={inputSt}
        onFocus={e => e.target.style.borderColor = color}
        onBlur={e => e.target.style.borderColor = color + "33"}
      />
    );

    const stages = [
      { id:"leads", icon:"\u{1F465}", label:"Leads Qualificados", meta:m.metaLeads, real:m.realLeads, width:100,
        rateId:"txCtt", rateLabel:"Taxa de Contato", rateMeta:m.metaTxContato, rateReal:m.txContato },
      { id:"contato", icon:"\u{1F4DE}", label:"Contato c/ Sucesso", meta:m.metaContato, real:m.realContato, editKey:"contato", width:88,
        rateId:"txAgend", rateLabel:"Taxa de Agendamento", rateMeta:m.metaTxAgendamento, rateReal:m.txAgendamento },
      { id:"rm", icon:"\u{1F4C5}", label:"Reuniões Marcadas", meta:m.metaRM, real:m.realRM, editKey:"rm", width:76,
        rateId:"txNoShow", rateLabel:"Taxa de No Show", rateMeta:m.metaTxNoShow, rateReal:m.txNoShow },
      { id:"rr", icon:"\u{1F91D}", label:"Reuniões Realizadas", meta:m.metaRR, real:m.realRR, editKey:"rr", width:64,
        noshow:true, nsMeta:m.metaNoShow, nsReal:m.realNoShow, nsEditKey:"noshow",
        rateId:"txConvRR", rateLabel:"Tx Conversão / R.R.", rateMeta:m.metaTxConvRR, rateReal:m.txConvRR },
      { id:"vendas", icon:"\u{1F4B0}", label:"Vendas", meta:m.metaVendas, real:m.realVendas, width:52,
        rateId:"txConvLeads", rateLabel:"Tx Conversão / Leads", rateMeta:m.metaTxConvLeads, rateReal:m.txConvLeads },
      { id:"aum", icon:"\u{1F3E6}", label:"AuM", meta:m.metaAuM, real:m.realAuM, isCur:true, width:42 },
      { id:"pl", icon:"\u{1F48E}", label:"PL Médio", meta:m.metaPL, real:m.realPL, isCur:true, width:36 },
    ];

    return (
      <div style={{ display:"flex", flexDirection:"column", gap:0, alignItems:"center" }}>
        {stages.map((s, idx) => {
          const ating = pctV(s.real, s.meta);
          const diff = s.real - s.meta;
          const ac = pctColor(ating);
          const isFirst = idx === 0;
          const isLast = idx === stages.length - 1;
          const rateExpanded = s.rateId && expandedRates[fk + s.rateId];

          return (
            <div key={s.id} style={{ width:"100%", maxWidth:700, display:"flex", flexDirection:"column", alignItems:"center" }}>
              <div style={{
                width:`${s.width}%`, minWidth:320,
                background:"linear-gradient(135deg, #1E293B, #172033)",
                border:`1px solid ${color}22`,
                borderRadius: isFirst ? "16px 16px 4px 4px" : isLast ? "4px 4px 16px 16px" : 4,
                padding:"16px 22px", position:"relative", overflow:"hidden",
                transition:"all 0.3s",
              }}>
                <div style={{ position:"absolute", left:0, top:0, bottom:0, width:4, background:color, opacity:0.6 }}/>
                <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, minWidth:180 }}>
                    <span style={{ fontSize:20 }}>{s.icon}</span>
                    <div>
                      <div style={{ color:"#E2E8F0", fontSize:14, fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>{s.label}</div>
                      {s.meta > 0 && (
                        <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:3 }}>
                          <span style={{ padding:"2px 8px", borderRadius:4, fontSize:11, fontWeight:700, fontFamily:"'JetBrains Mono',monospace", background:ac+"18", color:ac }}>
                            {ating.toFixed(0)}%
                          </span>
                          <span style={{ color:diffColor(diff), fontSize:11, fontWeight:600, fontFamily:"'JetBrains Mono',monospace" }}>
                            {fmtDiff(diff, s.isCur)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div style={{ flex:1 }}/>
                  <div style={{ textAlign:"right", minWidth:100 }}>
                    <div style={{ color:"#475569", fontSize:9, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>Meta</div>
                    <div style={{ color:"#94A3B8", fontSize:15, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>
                      {s.isCur ? (s.meta > 0 ? formatBRL(s.meta) : "—") : formatNum(s.meta)}
                    </div>
                  </div>
                  <div style={{ textAlign:"right", minWidth:110 }}>
                    <div style={{ color:"#475569", fontSize:9, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>Realizado</div>
                    <div style={{ fontSize:15, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>
                      {s.editKey ? editInput(s.editKey) : (
                        <span style={{ color: s.real > 0 ? "#F8FAFC" : "#334155" }}>
                          {s.isCur ? (s.real > 0 ? formatBRL(s.real) : "—") : formatNum(s.real)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                {s.noshow && (
                  <div style={{ marginTop:10, paddingTop:10, borderTop:"1px dashed #33415566", display:"flex", alignItems:"center", gap:14 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8, minWidth:180 }}>
                      <span style={{ fontSize:14 }}>{"\u{1F6AB}"}</span>
                      <span style={{ color:"#94A3B8", fontSize:12, fontFamily:"'DM Sans',sans-serif" }}>No Show</span>
                    </div>
                    <div style={{ flex:1 }}/>
                    <div style={{ textAlign:"right", minWidth:100 }}>
                      <span style={{ color:"#64748B", fontSize:13, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(s.nsMeta)}</span>
                    </div>
                    <div style={{ textAlign:"right", minWidth:110 }}>
                      {s.nsEditKey ? editInput(s.nsEditKey) : (
                        <span style={{ color:"#64748B", fontSize:13, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(s.nsReal)}</span>
                      )}
                    </div>
                  </div>
                )}
              </div>
              {s.rateId && (
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", position:"relative", zIndex:2 }}>
                  <button onClick={() => toggleRate(fk + s.rateId)} style={{
                    display:"flex", alignItems:"center", gap:6, padding:"5px 14px", borderRadius:20,
                    border:"1px solid #334155", background: rateExpanded ? "#334155" : "#1E293B",
                    cursor:"pointer", transition:"all 0.2s", margin:"-2px 0", position:"relative", zIndex:3,
                  }}>
                    <svg width="10" height="10" viewBox="0 0 10 10" style={{ transform:rateExpanded?"rotate(180deg)":"rotate(0deg)", transition:"transform 0.2s" }}>
                      <path d="M2 3L5 7L8 3" stroke="#64748B" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                    </svg>
                    <span style={{ color:"#94A3B8", fontSize:10, fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>{s.rateLabel}</span>
                    <span style={{ color:color, fontSize:11, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{s.rateReal.toFixed(0)}%</span>
                  </button>
                  {rateExpanded && (
                    <div style={{
                      background:"#0F172A", border:"1px solid #334155", borderRadius:10,
                      padding:"10px 18px", margin:"-1px 0 0", display:"flex", gap:24, alignItems:"center",
                      boxShadow:"0 4px 16px rgba(0,0,0,0.3)", position:"relative", zIndex:2,
                    }}>
                      <div>
                        <div style={{ color:"#475569", fontSize:9, textTransform:"uppercase", letterSpacing:1 }}>Meta</div>
                        <div style={{ color:"#3B82F6", fontSize:14, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{s.rateMeta.toFixed(0)}%</div>
                      </div>
                      <div style={{ width:1, height:24, background:"#334155" }}/>
                      <div>
                        <div style={{ color:"#475569", fontSize:9, textTransform:"uppercase", letterSpacing:1 }}>Real</div>
                        <div style={{ color:s.rateReal >= s.rateMeta ? "#10B981" : "#EF4444", fontSize:14, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{s.rateReal.toFixed(0)}%</div>
                      </div>
                      <div style={{ width:1, height:24, background:"#334155" }}/>
                      <div>
                        <div style={{ color:"#475569", fontSize:9, textTransform:"uppercase", letterSpacing:1 }}>Dif.</div>
                        <div style={{ color:s.rateReal >= s.rateMeta ? "#10B981" : "#EF4444", fontSize:14, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>
                          {(s.rateReal - s.rateMeta) >= 0 ? "+" : ""}{(s.rateReal - s.rateMeta).toFixed(0)}pp
                        </div>
                      </div>
                    </div>
                  )}
                  {!rateExpanded && <div style={{ width:2, height:6, background:"#334155" }}/>}
                </div>
              )}
              {!s.rateId && !isLast && <div style={{ width:2, height:8, background:"#334155" }}/>}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div>
      <div style={{ display:"flex", gap:6, marginBottom:28, background:"#1E293B", borderRadius:14, padding:5, boxShadow:"0 2px 12px rgba(0,0,0,0.15)" }}>
        {[
          { id:"total", label:"Funil Geral", color:"#8B5CF6", icon:"\u{1F4CA}" },
          ...funnelKeys.map(fk => ({ id:fk, label:FUNNELS[fk].name, color:FUNNELS[fk].color, icon:fk==="aplicacao"?"\u{1F4DD}":fk==="sessao"?"\u{1F3AF}":"\u{1F9F2}" })),
        ].map(opt => (
          <button key={opt.id} onClick={() => setActiveView(opt.id)} style={{
            flex:1, padding:"14px 16px", borderRadius:10, border:"none", cursor:"pointer",
            fontSize:13, fontFamily:"'DM Sans',sans-serif", fontWeight:700, transition:"all 0.2s",
            background:activeView===opt.id?`linear-gradient(135deg, ${opt.color}22, ${opt.color}11)`:"transparent",
            color:activeView===opt.id?opt.color:"#64748B",
            borderBottom:activeView===opt.id?`3px solid ${opt.color}`:"3px solid transparent",
          }}>
            <span style={{ marginRight:6 }}>{opt.icon}</span>{opt.label}
          </button>
        ))}
      </div>
      <div style={{ textAlign:"center", marginBottom:20 }}>
        <span style={{ color:"#475569", fontSize:11, fontFamily:"'DM Sans',sans-serif" }}>
          Dados até <strong style={{ color:"#F59E0B" }}>D-1 ({dMinus1 > 0 ? `${dMinus1.toString().padStart(2,"0")}/04` : "—"})</strong>
          {" · "}Clique nas taxas entre as etapas para expandir
        </span>
      </div>
      {renderFunnel(activeView)}
    </div>
  );
}
function GanttTab({ actions, setActions }) {
  const [editingId, setEditingId] = useState(null);
  const [filterChannel, setFilterChannel] = useState("all");
  const [filterFunnel, setFilterFunnel] = useState("all");

  const addAction = () => {
    setActions(prev => [...prev, {
      id: Date.now(), name: "Nova Ação", channel: "mp", funnel: "aplicacao", startDay: 1, endDay: 7,
    }]);
    setEditingId(Date.now());
  };

  const removeAction = (id) => { setActions(prev => prev.filter(a => a.id !== id)); setEditingId(null); };

  const updateAction = (id, field, value) => {
    setActions(prev => prev.map(a => {
      if (a.id !== id) return a;
      const updated = { ...a, [field]: value };
      if (field === "startDay" && updated.startDay > updated.endDay) updated.endDay = updated.startDay;
      if (field === "endDay" && updated.endDay < updated.startDay) updated.startDay = updated.endDay;
      return updated;
    }));
  };

  const filtered = actions.filter(a => {
    if (filterChannel !== "all" && a.channel !== filterChannel) return false;
    if (filterFunnel !== "all" && a.funnel !== filterFunnel) return false;
    return true;
  });

  // Sort: by channel then startDay
  const sorted = [...filtered].sort((a, b) => {
    const chOrder = { mp: 0, inbound: 1, social: 2, organico: 3 };
    if (chOrder[a.channel] !== chOrder[b.channel]) return chOrder[a.channel] - chOrder[b.channel];
    return a.startDay - b.startDay;
  });

  const cellW = 28;
  const rowH = 38;
  const labelW = 220;

  const handleBarMouseDown = (e, action, mode) => {
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const origStart = action.startDay;
    const origEnd = action.endDay;

    const onMove = (ev) => {
      const dx = ev.clientX - startX;
      const dayDelta = Math.round(dx / cellW);
      if (mode === "move") {
        const dur = origEnd - origStart;
        let newStart = Math.max(1, Math.min(APRIL_DAYS - dur, origStart + dayDelta));
        updateAction(action.id, "startDay", newStart);
        updateAction(action.id, "endDay", newStart + dur);
      } else if (mode === "resizeEnd") {
        updateAction(action.id, "endDay", Math.max(origStart, Math.min(APRIL_DAYS, origEnd + dayDelta)));
      } else if (mode === "resizeStart") {
        updateAction(action.id, "startDay", Math.max(1, Math.min(origEnd, origStart + dayDelta)));
      }
    };
    const onUp = () => { document.removeEventListener("mousemove", onMove); document.removeEventListener("mouseup", onUp); };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
  };

  const inputStyle = {
    padding:"5px 8px", borderRadius:6, border:"1px solid #334155", background:"#1E293B",
    color:"#F8FAFC", fontSize:12, fontFamily:"'DM Sans',sans-serif", outline:"none",
  };

  return (
    <div>
      {/* Toolbar */}
      <div style={{
        background:"#1E293B", borderRadius:12, padding:14, marginBottom:20,
        display:"flex", gap:12, alignItems:"center", flexWrap:"wrap",
      }}>
        <button onClick={addAction} style={{
          padding:"8px 18px", borderRadius:8, border:"none", cursor:"pointer",
          background:"linear-gradient(135deg, #3B82F6, #8B5CF6)", color:"#F8FAFC",
          fontSize:13, fontWeight:600, fontFamily:"'DM Sans',sans-serif",
        }}>+ Nova Ação</button>

        <div style={{ width:1, height:28, background:"#334155" }}/>

        <span style={{ color:"#64748B", fontSize:12, fontFamily:"'DM Sans',sans-serif" }}>Filtrar:</span>
        <select value={filterChannel} onChange={e => setFilterChannel(e.target.value)} style={{ ...inputStyle, cursor:"pointer" }}>
          <option value="all">Todos Canais</option>
          {Object.entries(CHANNEL_NAMES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select value={filterFunnel} onChange={e => setFilterFunnel(e.target.value)} style={{ ...inputStyle, cursor:"pointer" }}>
          <option value="all">Todos Funis</option>
          {Object.entries(FUNNELS).map(([k, f]) => <option key={k} value={k}>{f.name}</option>)}
        </select>

        <span style={{ color:"#475569", fontSize:11, marginLeft:"auto", fontFamily:"'DM Sans',sans-serif" }}>
          {sorted.length} ações · Arraste as barras para ajustar dias
        </span>
      </div>

      {/* Edit Panel */}
      {editingId && (() => {
        const act = actions.find(a => a.id === editingId);
        if (!act) return null;
        return (
          <div style={{
            background:"#1E293B", borderRadius:12, padding:16, marginBottom:16,
            border:"1px solid #3B82F6", display:"flex", gap:12, alignItems:"center", flexWrap:"wrap",
          }}>
            <span style={{ color:"#3B82F6", fontSize:12, fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>Editando:</span>
            <input value={act.name} onChange={e => updateAction(act.id, "name", e.target.value)}
              style={{ ...inputStyle, flex:1, minWidth:180 }} placeholder="Nome da ação" />
            <select value={act.channel} onChange={e => updateAction(act.id, "channel", e.target.value)} style={{ ...inputStyle, cursor:"pointer" }}>
              {Object.entries(CHANNEL_NAMES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
            <select value={act.funnel} onChange={e => updateAction(act.id, "funnel", e.target.value)} style={{ ...inputStyle, cursor:"pointer" }}>
              {Object.entries(FUNNELS).map(([k, f]) => <option key={k} value={k}>{f.name}</option>)}
            </select>
            <div style={{ display:"flex", alignItems:"center", gap:4 }}>
              <span style={{ color:"#64748B", fontSize:11 }}>Dia</span>
              <input type="number" min={1} max={act.endDay} value={act.startDay}
                onChange={e => updateAction(act.id, "startDay", Math.max(1, Math.min(act.endDay, Number(e.target.value))))}
                style={{ ...inputStyle, width:48, textAlign:"center", fontFamily:"'JetBrains Mono',monospace" }} />
              <span style={{ color:"#475569" }}>→</span>
              <input type="number" min={act.startDay} max={30} value={act.endDay}
                onChange={e => updateAction(act.id, "endDay", Math.max(act.startDay, Math.min(30, Number(e.target.value))))}
                style={{ ...inputStyle, width:48, textAlign:"center", fontFamily:"'JetBrains Mono',monospace" }} />
            </div>
            <span style={{ color:"#94A3B8", fontSize:12, fontFamily:"'JetBrains Mono',monospace" }}>
              {act.endDay - act.startDay + 1} dias
            </span>
            <button onClick={() => removeAction(act.id)} style={{
              padding:"6px 12px", borderRadius:6, border:"none", background:"#7F1D1D",
              color:"#FCA5A5", fontSize:12, cursor:"pointer",
            }}>Excluir</button>
            <button onClick={() => setEditingId(null)} style={{
              padding:"6px 12px", borderRadius:6, border:"1px solid #334155", background:"transparent",
              color:"#94A3B8", fontSize:12, cursor:"pointer",
            }}>Fechar</button>
          </div>
        );
      })()}

      {/* Gantt Chart */}
      <div style={{ background:"#1E293B", borderRadius:12, overflow:"hidden" }}>
        <div style={{ overflowX:"auto" }}>
          <div style={{ minWidth: labelW + (APRIL_DAYS * cellW) + 20, position:"relative" }}>
            {/* Header row */}
            <div style={{ display:"flex", position:"sticky", top:0, zIndex:5, background:"#0F172A" }}>
              <div style={{ minWidth:labelW, padding:"10px 12px", fontSize:11, color:"#94A3B8", fontWeight:600, fontFamily:"'DM Sans',sans-serif", borderRight:"1px solid #334155" }}>
                AÇÃO
              </div>
              <div style={{ display:"flex" }}>
                {Array.from({ length: APRIL_DAYS }, (_, i) => i + 1).map(d => {
                  const isWknd = isWeekendDay(d);
                  const isWeekStart = WEEKS.some(w => w.days[0] === d);
                  return (
                    <div key={d} style={{
                      width:cellW, textAlign:"center", fontSize:10, padding:"6px 0",
                      color: isWknd ? "#475569" : "#94A3B8",
                      fontFamily:"'JetBrains Mono',monospace", fontWeight:600,
                      borderLeft: isWeekStart ? "2px solid #334155" : "1px solid #1E293B22",
                      background: isWknd ? "#0F172A" : "transparent",
                    }}>
                      <div>{d}</div>
                      <div style={{ fontSize:8, color:"#475569", marginTop:1 }}>{DAY_NAMES_APR[d]}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Rows */}
            {sorted.map((action, ri) => {
              const barStart = (action.startDay - 1) * cellW;
              const barWidth = (action.endDay - action.startDay + 1) * cellW;
              const chColor = CHANNEL_COLORS[action.channel];
              const fColor = FUNNELS[action.funnel]?.color || "#64748B";
              const isEditing = editingId === action.id;

              return (
                <div key={action.id} style={{
                  display:"flex", borderTop:"1px solid #334155",
                  background: isEditing ? "#3B82F611" : ri % 2 === 0 ? "transparent" : "#0F172A22",
                  cursor:"pointer",
                }} onClick={() => setEditingId(action.id)}>
                  {/* Label */}
                  <div style={{
                    minWidth:labelW, padding:"8px 12px", display:"flex", alignItems:"center", gap:8,
                    borderRight:"1px solid #334155", overflow:"hidden",
                  }}>
                    <div style={{ width:8, height:8, borderRadius:2, background:chColor, flexShrink:0 }}/>
                    <div style={{ width:6, height:6, borderRadius:"50%", background:fColor, flexShrink:0, border:"1px solid #0F172A" }}/>
                    <span style={{
                      fontSize:12, fontWeight:500, color: isEditing ? "#F8FAFC" : "#CBD5E1",
                      fontFamily:"'DM Sans',sans-serif", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap",
                    }}>{action.name}</span>
                  </div>
                  {/* Bar area */}
                  <div style={{ position:"relative", height:rowH, flex:1 }}>
                    {/* Weekend shading */}
                    {Array.from({ length: APRIL_DAYS }, (_, i) => i + 1).filter(isWeekendDay).map(d => (
                      <div key={d} style={{
                        position:"absolute", left:(d - 1) * cellW, top:0, width:cellW, height:"100%",
                        background:"#0F172A44",
                      }}/>
                    ))}
                    {/* Week separators */}
                    {WEEKS.filter((_, i) => i > 0).map((w, i) => (
                      <div key={i} style={{
                        position:"absolute", left:(w.days[0] - 1) * cellW, top:0, width:2, height:"100%",
                        background:"#334155",
                      }}/>
                    ))}
                    {/* The bar */}
                    <div
                      style={{
                        position:"absolute", top:6, left:barStart, width:barWidth, height:rowH - 12,
                        background:`linear-gradient(135deg, ${chColor}CC, ${chColor}88)`,
                        borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center",
                        border: isEditing ? `2px solid ${chColor}` : `1px solid ${chColor}44`,
                        boxShadow: isEditing ? `0 0 12px ${chColor}33` : "none",
                        cursor:"grab", userSelect:"none", overflow:"hidden",
                      }}
                      onMouseDown={e => handleBarMouseDown(e, action, "move")}
                    >
                      {/* Resize handles */}
                      <div
                        style={{ position:"absolute", left:0, top:0, width:6, height:"100%", cursor:"ew-resize", borderRadius:"6px 0 0 6px" }}
                        onMouseDown={e => handleBarMouseDown(e, action, "resizeStart")}
                      />
                      <div
                        style={{ position:"absolute", right:0, top:0, width:6, height:"100%", cursor:"ew-resize", borderRadius:"0 6px 6px 0" }}
                        onMouseDown={e => handleBarMouseDown(e, action, "resizeEnd")}
                      />
                      {barWidth > 60 && (
                        <span style={{
                          fontSize:10, fontWeight:600, color:"#FFF", textShadow:"0 1px 3px rgba(0,0,0,0.5)",
                          fontFamily:"'DM Sans',sans-serif", pointerEvents:"none",
                          overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", padding:"0 8px",
                        }}>
                          {action.endDay - action.startDay + 1}d
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {sorted.length === 0 && (
              <div style={{ padding:40, textAlign:"center", color:"#475569", fontSize:14, fontFamily:"'DM Sans',sans-serif" }}>
                Nenhuma ação encontrada. Clique em "+ Nova Ação" para começar.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div style={{
        background:"#1E293B", borderRadius:10, padding:14, marginTop:16,
        display:"flex", gap:20, flexWrap:"wrap", alignItems:"center",
      }}>
        <span style={{ color:"#64748B", fontSize:11, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif" }}>Legenda:</span>
        <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
          <span style={{ color:"#64748B", fontSize:11, fontFamily:"'DM Sans',sans-serif" }}>Canais:</span>
          {Object.entries(CHANNEL_NAMES).map(([k, v]) => (
            <div key={k} style={{ display:"flex", alignItems:"center", gap:4 }}>
              <div style={{ width:8, height:8, borderRadius:2, background:CHANNEL_COLORS[k] }}/>
              <span style={{ color:CHANNEL_COLORS[k], fontSize:11, fontFamily:"'DM Sans',sans-serif" }}>{v}</span>
            </div>
          ))}
        </div>
        <div style={{ width:1, height:16, background:"#334155" }}/>
        <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
          <span style={{ color:"#64748B", fontSize:11, fontFamily:"'DM Sans',sans-serif" }}>Funis:</span>
          {Object.entries(FUNNELS).map(([k, f]) => (
            <div key={k} style={{ display:"flex", alignItems:"center", gap:4 }}>
              <div style={{ width:6, height:6, borderRadius:"50%", background:f.color }}/>
              <span style={{ color:f.color, fontSize:11, fontFamily:"'DM Sans',sans-serif" }}>{f.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Wrapper: disables all inputs inside when locked
function MacroTab({ macro, setMacro }) {
  const [activeSection, setActiveSection] = useState("budget");

  const updateChannel = (fk, ch, field, value) => {
    setMacro(prev => {
      const next = JSON.parse(JSON.stringify(prev));
      next.funnels[fk].channels[ch][field] = value;
      return next;
    });
  };

  const updateWeek = (idx, value) => {
    setMacro(prev => {
      const next = { ...prev, weekDistribution: [...prev.weekDistribution] };
      next.weekDistribution[idx] = value;
      return next;
    });
  };

  const updateBudget = (value) => setMacro(prev => ({ ...prev, budgetMP: value }));

  const updateCPL = (fk, value) => {
    setMacro(prev => {
      const next = JSON.parse(JSON.stringify(prev));
      next.funnels[fk].cpl = value;
      return next;
    });
  };

  const inputS = { padding:"8px 10px", borderRadius:8, border:"1px solid #334155", background:"#0F172A", color:"#F8FAFC", fontSize:13, textAlign:"right", fontFamily:"'JetBrains Mono',monospace", outline:"none", width:90, transition:"border-color 0.2s" };
  const pctInput = (val, onChange) => (
    <div style={{ display:"flex", alignItems:"center", gap:2 }}>
      <input type="number" step={1} min={0} max={100} value={Math.round(val * 100)} onChange={e => onChange(Number(e.target.value) / 100)} style={{ ...inputS, width:60 }} />
      <span style={{ color:"#475569", fontSize:11 }}>%</span>
    </div>
  );
  const moneyInput = (val, onChange) => (
    <input type="text" value={val.toLocaleString("pt-BR")} onChange={e => { const raw = e.target.value.replace(/\D/g, ""); onChange(Number(raw) || 0); }} style={{ ...inputS, width:120 }}
      onFocus={e => e.target.style.borderColor="#3B82F6"} onBlur={e => e.target.style.borderColor="#334155"} />
  );

  const sections = [
    { id:"budget", label:"💰 Orçamento & CPLs", icon:"💰" },
    { id:"rm", label:"📅 Taxas de Reunião Marcada", icon:"📅" },
    { id:"rr", label:"🤝 Taxas de Reunião Realizada", icon:"🤝" },
    { id:"vendas", label:"💵 Taxas de Conversão em Vendas", icon:"💵" },
    { id:"ticket", label:"🎫 Ticket Médio", icon:"🎫" },
    { id:"weeks", label:"📊 Distribuição Semanal de AuM", icon:"📊" },
  ];

  const renderRateTable = (field, label) => (
    <div style={{ background:"#1E293B", borderRadius:14, overflow:"hidden", border:"1px solid #334155" }}>
      <div style={{ padding:"16px 20px", borderBottom:"1px solid #334155" }}>
        <h3 style={{ margin:0, color:"#F8FAFC", fontSize:15, fontWeight:700, fontFamily:"'DM Sans',sans-serif" }}>{label}</h3>
        <p style={{ margin:"4px 0 0", color:"#64748B", fontSize:11 }}>Edite as taxas por funil e canal (em %)</p>
      </div>
      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:"#0F172A" }}>
              <th style={{ padding:"10px 16px", textAlign:"left", color:"#94A3B8", fontSize:11, fontWeight:600, minWidth:150 }}>Canal</th>
              {FUNNEL_KEYS.map(fk => (
                <th key={fk} style={{ padding:"10px 12px", textAlign:"center", color:FUNNELS_DISPLAY[fk].color, fontSize:11, fontWeight:700, minWidth:100 }}>
                  {FUNNELS_DISPLAY[fk].name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CHANNEL_KEYS.map(ch => (
              <tr key={ch} style={{ borderBottom:"1px solid #33415544" }}>
                <td style={{ padding:"10px 16px", display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ width:8, height:8, borderRadius:2, background:CHANNEL_COLORS[ch] }}/>
                  <span style={{ color:"#E2E8F0", fontSize:13, fontWeight:500 }}>{CHANNEL_NAMES[ch]}</span>
                </td>
                {FUNNEL_KEYS.map(fk => (
                  <td key={fk} style={{ padding:"6px 12px", textAlign:"center" }}>
                    {field === "ticket" ? moneyInput(macro.funnels[fk].channels[ch][field], v => updateChannel(fk, ch, field, v))
                      : pctInput(macro.funnels[fk].channels[ch][field], v => updateChannel(fk, ch, field, v))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div>
      {/* Section Tabs */}
      <div style={{ display:"flex", gap:4, marginBottom:24, background:"#1E293B", borderRadius:12, padding:4, flexWrap:"wrap" }}>
        {sections.map(s => (
          <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
            padding:"10px 14px", borderRadius:8, border:"none", cursor:"pointer", fontSize:12,
            fontFamily:"'DM Sans',sans-serif", fontWeight:600, transition:"all 0.15s",
            background: activeSection === s.id ? "#334155" : "transparent",
            color: activeSection === s.id ? "#F8FAFC" : "#64748B",
          }}>{s.label}</button>
        ))}
      </div>

      {activeSection === "budget" && (
        <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
          {/* Budget */}
          <div style={{ background:"#1E293B", borderRadius:14, padding:24, border:"1px solid #334155" }}>
            <h3 style={{ margin:"0 0 16px", color:"#F8FAFC", fontSize:15, fontWeight:700, fontFamily:"'DM Sans',sans-serif" }}>Orçamento Mensal de Mídias Pagas</h3>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <span style={{ color:"#64748B", fontSize:16 }}>R$</span>
              <input type="text" value={macro.budgetMP.toLocaleString("pt-BR")}
                onChange={e => { const raw = e.target.value.replace(/\D/g, ""); updateBudget(Number(raw) || 0); }}
                style={{ ...inputS, width:200, fontSize:20, fontWeight:700, padding:"12px 16px" }}
                onFocus={e => e.target.style.borderColor="#F59E0B"} onBlur={e => e.target.style.borderColor="#334155"} />
            </div>
          </div>
          {/* CPLs */}
          <div style={{ background:"#1E293B", borderRadius:14, padding:24, border:"1px solid #334155" }}>
            <h3 style={{ margin:"0 0 16px", color:"#F8FAFC", fontSize:15, fontWeight:700, fontFamily:"'DM Sans',sans-serif" }}>CPL por Funil (Mídias Pagas)</h3>
            <div style={{ display:"flex", gap:20, flexWrap:"wrap" }}>
              {FUNNEL_KEYS.map(fk => (
                <div key={fk} style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ width:8, height:8, borderRadius:2, background:FUNNELS_DISPLAY[fk].color }}/>
                  <span style={{ color:FUNNELS_DISPLAY[fk].color, fontSize:13, fontWeight:600, minWidth:130 }}>{FUNNELS_DISPLAY[fk].name}</span>
                  <span style={{ color:"#64748B" }}>R$</span>
                  <input type="number" min={0} value={macro.funnels[fk].cpl}
                    onChange={e => updateCPL(fk, Number(e.target.value) || 0)}
                    style={{ ...inputS, width:80 }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSection === "rm" && renderRateTable("rm", "Taxa de Reunião Marcada")}
      {activeSection === "rr" && renderRateTable("rr", "Taxa de Reunião Realizada")}
      {activeSection === "vendas" && renderRateTable("vendas", "Taxa de Conversão em Vendas")}
      {activeSection === "ticket" && (
        <div style={{ background:"#1E293B", borderRadius:14, overflow:"hidden", border:"1px solid #334155" }}>
          <div style={{ padding:"16px 20px", borderBottom:"1px solid #334155" }}>
            <h3 style={{ margin:0, color:"#F8FAFC", fontSize:15, fontWeight:700, fontFamily:"'DM Sans',sans-serif" }}>Ticket Médio por Funil e Canal</h3>
            <p style={{ margin:"4px 0 0", color:"#64748B", fontSize:11 }}>Valor em R$ do ticket médio de AuM por venda</p>
          </div>
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <thead>
                <tr style={{ background:"#0F172A" }}>
                  <th style={{ padding:"10px 16px", textAlign:"left", color:"#94A3B8", fontSize:11, fontWeight:600, minWidth:150 }}>Canal</th>
                  {FUNNEL_KEYS.map(fk => (
                    <th key={fk} style={{ padding:"10px 12px", textAlign:"center", color:FUNNELS_DISPLAY[fk].color, fontSize:11, fontWeight:700, minWidth:130 }}>
                      {FUNNELS_DISPLAY[fk].name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CHANNEL_KEYS.map(ch => (
                  <tr key={ch} style={{ borderBottom:"1px solid #33415544" }}>
                    <td style={{ padding:"10px 16px", display:"flex", alignItems:"center", gap:8 }}>
                      <div style={{ width:8, height:8, borderRadius:2, background:CHANNEL_COLORS[ch] }}/>
                      <span style={{ color:"#E2E8F0", fontSize:13, fontWeight:500 }}>{CHANNEL_NAMES[ch]}</span>
                    </td>
                    {FUNNEL_KEYS.map(fk => (
                      <td key={fk} style={{ padding:"6px 12px", textAlign:"center" }}>
                        {moneyInput(macro.funnels[fk].channels[ch].ticket, v => updateChannel(fk, ch, "ticket", v))}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSection === "weeks" && (
        <div style={{ background:"#1E293B", borderRadius:14, padding:24, border:"1px solid #334155" }}>
          <h3 style={{ margin:"0 0 8px", color:"#F8FAFC", fontSize:15, fontWeight:700, fontFamily:"'DM Sans',sans-serif" }}>Distribuição Semanal do AuM</h3>
          <p style={{ margin:"0 0 20px", color:"#64748B", fontSize:12 }}>Define qual % da meta mensal de AuM deve ser alcançada em cada semana. Reflete diretamente na aba Consolidação AuM.</p>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {macro.weekDistribution.map((pct, i) => {
              const label = i < 3 ? `Semana ${i + 1}` : "Semana 4 + restante";
              const barColor = ["#3B82F6","#8B5CF6","#10B981","#F59E0B"][i];
              return (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:14 }}>
                  <span style={{ color:"#CBD5E1", fontSize:13, fontWeight:600, fontFamily:"'DM Sans',sans-serif", minWidth:140 }}>{label}</span>
                  <input type="number" min={0} max={100} step={1} value={Math.round(pct * 100)}
                    onChange={e => updateWeek(i, Number(e.target.value) / 100)}
                    style={{ ...inputS, width:60 }} />
                  <span style={{ color:"#475569", fontSize:12 }}>%</span>
                  <div style={{ flex:1, height:8, background:"#0F172A", borderRadius:4, overflow:"hidden" }}>
                    <div style={{ width:`${pct * 100}%`, height:"100%", background:barColor, borderRadius:4, transition:"width 0.3s" }}/>
                  </div>
                </div>
              );
            })}
            <div style={{ marginTop:8, padding:"10px 14px", background:"#0F172A", borderRadius:8, display:"flex", justifyContent:"space-between" }}>
              <span style={{ color:"#94A3B8", fontSize:12, fontFamily:"'DM Sans',sans-serif" }}>Total</span>
              <span style={{
                color: Math.abs(macro.weekDistribution.reduce((a,b) => a+b, 0) - 1) < 0.01 ? "#10B981" : "#EF4444",
                fontSize:14, fontWeight:700, fontFamily:"'JetBrains Mono',monospace",
              }}>
                {(macro.weekDistribution.reduce((a,b) => a+b, 0) * 100).toFixed(0)}%
                {Math.abs(macro.weekDistribution.reduce((a,b) => a+b, 0) - 1) >= 0.01 && " ⚠️ deve somar 100%"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CapacityTab({ selectedDay, capacityData, setCapacityData }) {
  // Determine current week's business days (Mon-Fri) based on selectedDay in April 2026
  const weekDays = useMemo(() => {
    const current = new Date(2026, 3, selectedDay); // April 2026
    const dow = current.getDay(); // 0=Sun, 1=Mon...
    // Find Monday of this week
    const mondayOffset = dow === 0 ? -6 : 1 - dow;
    const monday = new Date(2026, 3, selectedDay + mondayOffset);
    const days = [];
    for (let i = 0; i < 5; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const dayNum = d.getDate();
      const month = d.getMonth(); // 3 = April
      const key = `${d.getFullYear()}-${String(month + 1).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;
      const dayNames = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
      days.push({
        key,
        dayNum,
        month: month + 1,
        year: d.getFullYear(),
        label: dayNames[d.getDay()],
        fullLabel: `${String(dayNum).padStart(2, "0")}/${String(month + 1).padStart(2, "0")}`,
        isToday: dayNum === selectedDay && month === 3,
        isPast: (month < 3) || (month === 3 && dayNum < selectedDay),
      });
    }
    return days;
  }, [selectedDay]);

  const getVal = (key, field) => capacityData[key]?.[field] ?? null;
  const setVal = (key, field, value) => {
    setCapacityData(prev => ({
      ...prev,
      [key]: { ...(prev[key] || {}), [field]: value },
    }));
  };

  // Defaults
  const getCapTotal = (key) => getVal(key, "capTotal") ?? 60;
  const getCapNovos = (key) => getVal(key, "capNovos") ?? 45;
  const getCapFup = (key) => getVal(key, "capFup") ?? 15;
  const getReuFup = (key) => getVal(key, "reuFup") ?? 0;
  const getReuNovos = (key) => getVal(key, "reuNovos") ?? 0;
  const getGap = (key) => getCapTotal(key) - (getReuFup(key) + getReuNovos(key));

  const rows = [
    { id: "capTotal", label: "Capacity Total", icon: "📊", editable: true, getter: getCapTotal, color: "#3B82F6" },
    { id: "capNovos", label: "Capacity Novos", icon: "🆕", editable: true, getter: getCapNovos, color: "#8B5CF6" },
    { id: "capFup", label: "Capacity FUP", icon: "🔄", editable: true, getter: getCapFup, color: "#F59E0B" },
    { id: "reuFup", label: "Reuniões Follow Up", icon: "📞", editable: true, getter: getReuFup, color: "#EC4899" },
    { id: "reuNovos", label: "Reuniões Novos Leads", icon: "🤝", editable: true, getter: getReuNovos, color: "#14B8A6" },
    { id: "gap", label: "Capacity Disponível", icon: "🎯", editable: false, getter: getGap, color: null },
  ];

  const inputSt = {
    width: "100%", padding: "8px 10px", borderRadius: 8, border: "1px solid #334155",
    background: "#0F172A", color: "#F8FAFC", fontSize: 15, textAlign: "center",
    fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, outline: "none",
  };

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h3 style={{ margin: "0 0 6px", color: "#F8FAFC", fontSize: 18, fontWeight: 700, fontFamily: "'DM Sans',sans-serif" }}>
          📋 Capacity Closers
        </h3>
        <p style={{ margin: 0, color: "#64748B", fontSize: 12 }}>
          Semana de {weekDays[0]?.fullLabel} a {weekDays[4]?.fullLabel} · Visão de capacity da equipe comercial
        </p>
      </div>

      <div style={{
        background: "#1E293B", borderRadius: 16, overflow: "hidden",
        border: "1px solid #334155", boxShadow: "0 4px 24px rgba(0,0,0,0.2)",
      }}>
        {/* Header row */}
        <div style={{
          display: "grid", gridTemplateColumns: `220px repeat(${weekDays.length}, 1fr)`,
          background: "#0F172A", borderBottom: "2px solid #334155",
        }}>
          <div style={{ padding: "14px 18px", color: "#94A3B8", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>
            Visão Marketing
          </div>
          {weekDays.map(d => (
            <div key={d.key} style={{
              padding: "10px 8px", textAlign: "center",
              background: d.isToday ? "#3B82F611" : "transparent",
              borderLeft: "1px solid #33415544",
            }}>
              <div style={{ color: d.isToday ? "#3B82F6" : "#64748B", fontSize: 10, fontWeight: 700, fontFamily: "'DM Sans',sans-serif" }}>
                {d.label}
              </div>
              <div style={{
                color: d.isToday ? "#3B82F6" : "#CBD5E1", fontSize: 14, fontWeight: 700,
                fontFamily: "'JetBrains Mono',monospace",
              }}>
                {d.fullLabel}
              </div>
              {d.isToday && <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#3B82F6", margin: "4px auto 0" }}/>}
            </div>
          ))}
        </div>

        {/* Data rows */}
        {rows.map((row, ri) => {
          const isGap = row.id === "gap";
          const isSeparator = row.id === "reuFup"; // separator before reuniões
          return (
            <div key={row.id}>
              {isSeparator && <div style={{ height: 2, background: "linear-gradient(90deg, #334155, #3B82F633, #334155)" }}/>}
              <div style={{
                display: "grid", gridTemplateColumns: `220px repeat(${weekDays.length}, 1fr)`,
                borderBottom: isGap ? "none" : "1px solid #33415522",
                background: isGap ? "linear-gradient(135deg, #0F172A, #172033)" : "transparent",
              }}>
                {/* Row label */}
                <div style={{
                  padding: isGap ? "16px 18px" : "12px 18px", display: "flex", alignItems: "center", gap: 10,
                  borderRight: "1px solid #33415544",
                }}>
                  <span style={{ fontSize: 16 }}>{row.icon}</span>
                  <span style={{
                    color: isGap ? "#F8FAFC" : "#CBD5E1", fontSize: 13,
                    fontWeight: isGap ? 800 : 500, fontFamily: "'DM Sans',sans-serif",
                  }}>
                    {row.label}
                  </span>
                </div>

                {/* Day cells */}
                {weekDays.map(d => {
                  const val = row.getter(d.key);
                  if (isGap) {
                    const gapColor = val > 0 ? "#EF4444" : val === 0 ? "#10B981" : "#10B981";
                    const absVal = Math.abs(val);
                    return (
                      <div key={d.key} style={{
                        padding: "12px 8px", textAlign: "center", borderLeft: "1px solid #33415544",
                        background: d.isToday ? "#3B82F608" : "transparent",
                      }}>
                        <span style={{
                          color: val > 0 ? "#10B981" : val === 0 ? "#64748B" : "#EF4444",
                          fontSize: 20, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace",
                        }}>
                          {val}
                        </span>
                      </div>
                    );
                  }
                  return (
                    <div key={d.key} style={{
                      padding: "6px 8px", textAlign: "center", borderLeft: "1px solid #33415544",
                      background: d.isToday ? "#3B82F608" : "transparent",
                    }}>
                      {row.editable ? (
                        <input
                          type="number" min={0}
                          value={val || ""}
                          placeholder={row.id.startsWith("cap") ? String(row.getter(d.key)) : "0"}
                          onChange={e => setVal(d.key, row.id, Math.max(0, Number(e.target.value) || 0))}
                          style={{
                            ...inputSt,
                            borderColor: d.isToday ? "#3B82F644" : "#334155",
                            color: row.id.startsWith("reu") ? (val > 0 ? "#F8FAFC" : "#334155") : "#94A3B8",
                          }}
                          onFocus={e => e.target.style.borderColor = row.color}
                          onBlur={e => e.target.style.borderColor = d.isToday ? "#3B82F644" : "#334155"}
                        />
                      ) : (
                        <span style={{ color: "#94A3B8", fontSize: 15, fontWeight: 700, fontFamily: "'JetBrains Mono',monospace" }}>
                          {val}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary cards */}
      <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
        {[
          { label: "Capacity Semanal", value: weekDays.reduce((s, d) => s + getCapTotal(d.key), 0), icon: "📊", color: "#3B82F6" },
          { label: "Total Reuniões Agendadas", value: weekDays.reduce((s, d) => s + getReuFup(d.key) + getReuNovos(d.key), 0), icon: "📅", color: "#8B5CF6" },
          { label: "Capacity Disponível Total", value: weekDays.reduce((s, d) => s + getGap(d.key), 0), icon: "🎯", color: null },
        ].map(c => (
          <div key={c.label} style={{
            flex: 1, minWidth: 180, padding: "16px 20px", borderRadius: 14,
            background: "linear-gradient(135deg, #1E293B, #172033)",
            border: `1px solid ${c.color ? c.color + "33" : "#33415566"}`,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
              <span style={{ fontSize: 14 }}>{c.icon}</span>
              <span style={{ color: "#94A3B8", fontSize: 11, fontWeight: 600, fontFamily: "'DM Sans',sans-serif" }}>{c.label}</span>
            </div>
            <div style={{
              fontSize: 24, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace",
              color: c.color === null ? (c.value > 0 ? "#10B981" : c.value === 0 ? "#64748B" : "#EF4444") : "#F8FAFC",
            }}>
              {c.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DashboardTab({ totalAum, digitalAum, mgmAum, funnelProportions, selectedDay, dMinus1, salesRealized, leadsRealized }) {
  const [dashView, setDashView] = useState("geral");
  const funnelKeys = ["aplicacao", "sessao", "leadmagnet"];
  // Use view-specific AuM for targets
  const viewAum = dashView === "digital" ? digitalAum : dashView === "mgm" ? mgmAum : totalAum;
  const dailyTargets = useMemo(() => calcDailyTargets(viewAum), [viewAum]);

  // Helper: get realized values based on view
  const getRealAum = (d) => {
    const r = salesRealized[d];
    if (!r) return 0;
    if (dashView === "digital") return r.digitalAum || 0;
    if (dashView === "mgm") return r.mgmAum || 0;
    return (r.digitalAum || 0) + (r.mgmAum || 0);
  };
  const getRealCli = (d) => {
    const r = salesRealized[d];
    if (!r) return 0;
    if (dashView === "digital") return r.digitalCli || 0;
    if (dashView === "mgm") return r.mgmCli || 0;
    return (r.digitalCli || 0) + (r.mgmCli || 0);
  };

  // AuM & Clientes: meta até a data, meta mês, realizado
  const aumData = useMemo(() => {
    let metaAcum = 0, realAcum = 0, metaCliAcum = 0, realCliAcum = 0;
    let metaAteDateAum = 0, metaAteDateCli = 0;
    const days = [];
    for (let d = 1; d <= APRIL_DAYS; d++) {
      const t = dailyTargets[d];
      metaAcum += t.aum; metaCliAcum += t.clientes;
      const rAum = getRealAum(d);
      const rCli = getRealCli(d);
      if (d <= dMinus1) {
        realAcum += rAum;
        realCliAcum += rCli;
        metaAteDateAum += t.aum;
        metaAteDateCli += t.clientes;
      }
      days.push({
        day: d, metaDiaAum: t.aum, metaDiaCli: t.clientes,
        realDiaAum: d <= dMinus1 ? rAum : null,
        realDiaCli: d <= dMinus1 ? rCli : null,
      });
    }
    return { days, metaMes: metaAcum, metaAteDateAum, realAum: realAcum, metaMesCli: metaCliAcum, metaAteDateCli, realCli: realCliAcum };
  }, [dailyTargets, dMinus1, salesRealized, dashView]);

  const pctAumDate = aumData.metaAteDateAum > 0 ? (aumData.realAum / aumData.metaAteDateAum) * 100 : 0;
  const pctAumMes = aumData.metaMes > 0 ? (aumData.realAum / aumData.metaMes) * 100 : 0;
  const pctCliDate = aumData.metaAteDateCli > 0 ? (aumData.realCli / aumData.metaAteDateCli) * 100 : 0;
  const pctCliMes = aumData.metaMesCli > 0 ? (aumData.realCli / aumData.metaMesCli) * 100 : 0;

  // Leads por funil (includes MGM based on view)
  const allFunnelKeys = dashView === "mgm" ? ["mgm"] : dashView === "digital" ? funnelKeys : [...funnelKeys, "mgm"];
  const leadsData = useMemo(() => {
    const result = {};
    let totalMetaMes = 0, totalMetaDate = 0, totalReal = 0;

    // Digital funnels (skip if MGM only)
    if (dashView !== "mgm") {
      funnelKeys.forEach(fk => {
        const funnelAum = digitalAum * (funnelProportions[fk] || 0);
        const metaMes = leadsFromAumWeighted(fk, funnelAum);
        const metaDate = dMinus1 > 0 ? metaMes * (dMinus1 / APRIL_DAYS) : 0;
        let realTotal = 0;
        const daily = [];
        for (let d = 1; d <= APRIL_DAYS; d++) {
          const r = d <= dMinus1 ? (leadsRealized[d]?.[fk] || 0) : 0;
          if (d <= dMinus1) realTotal += r;
          daily.push({ day: d, real: d <= dMinus1 ? r : null });
        }
        result[fk] = { metaMes, metaDate, real: realTotal, pctDate: metaDate > 0 ? (realTotal / metaDate) * 100 : 0, pctMes: metaMes > 0 ? (realTotal / metaMes) * 100 : 0, daily };
        totalMetaMes += metaMes; totalMetaDate += metaDate; totalReal += realTotal;
      });
    }

    // MGM leads (skip if Digital only)
    if (dashView !== "digital") {
      const mgmRates = _M.funnels?.mgm || { rm:0.5, rr:0.7, vendas:0.23, ticket:1100000 };
      const mgmMetaMes = mgmRates.ticket > 0 && mgmRates.vendas > 0 ? mgmAum / (mgmRates.vendas * mgmRates.ticket) : 0;
      const mgmMetaDate = dMinus1 > 0 ? mgmMetaMes * (dMinus1 / APRIL_DAYS) : 0;
      let mgmReal = 0;
      const mgmDaily = [];
      for (let d = 1; d <= APRIL_DAYS; d++) {
        const r = d <= dMinus1 ? (leadsRealized[d]?.mgm || 0) : 0;
        if (d <= dMinus1) mgmReal += r;
        mgmDaily.push({ day: d, real: d <= dMinus1 ? r : null });
      }
      result.mgm = { metaMes: mgmMetaMes, metaDate: mgmMetaDate, real: mgmReal, pctDate: mgmMetaDate > 0 ? (mgmReal / mgmMetaDate) * 100 : 0, pctMes: mgmMetaMes > 0 ? (mgmReal / mgmMetaMes) * 100 : 0, daily: mgmDaily };
      totalMetaMes += mgmMetaMes; totalMetaDate += mgmMetaDate; totalReal += mgmReal;
    }

    result.total = { metaMes: totalMetaMes, metaDate: totalMetaDate, real: totalReal, pctDate: totalMetaDate > 0 ? (totalReal / totalMetaDate) * 100 : 0, pctMes: totalMetaMes > 0 ? (totalReal / totalMetaMes) * 100 : 0 };
    return result;
  }, [digitalAum, mgmAum, funnelProportions, dMinus1, leadsRealized, dashView]);

  const pctColor = (p) => p >= 100 ? "#10B981" : p >= 70 ? "#F59E0B" : "#EF4444";

  // ═══ KPI Card ═══
  const kpiCard = (title, icon, realVal, metaDate, metaMes, pctD, pctM, isCur) => {
    const fmt = isCur ? formatBRL : formatNum;
    return (
      <div style={{ background:"linear-gradient(135deg, #1E293B, #172033)", borderRadius:16, padding:20, border:"1px solid #334155", flex:1, minWidth:200 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
          <span style={{ fontSize:18 }}>{icon}</span>
          <span style={{ color:"#94A3B8", fontSize:12, fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>{title}</span>
        </div>
        <div style={{ fontSize:28, fontWeight:800, fontFamily:"'JetBrains Mono',monospace", color:"#F8FAFC", lineHeight:1 }}>
          {fmt(realVal)}
        </div>
        {/* Meta até a data */}
        <div style={{ marginTop:12 }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
            <span style={{ color:"#64748B", fontSize:10, fontFamily:"'DM Sans',sans-serif" }}>Meta até a data: {fmt(metaDate)}</span>
            <span style={{ color:pctColor(pctD), fontSize:12, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{pctD.toFixed(0)}%</span>
          </div>
          <div style={{ height:6, background:"#0F172A", borderRadius:3, overflow:"hidden" }}>
            <div style={{ width:`${Math.min(pctD, 100)}%`, height:"100%", background:pctColor(pctD), borderRadius:3, transition:"width 0.5s" }}/>
          </div>
        </div>
        {/* Meta do mês */}
        <div style={{ marginTop:10 }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
            <span style={{ color:"#64748B", fontSize:10, fontFamily:"'DM Sans',sans-serif" }}>Meta do mês: {fmt(metaMes)}</span>
            <span style={{ color:pctColor(pctM), fontSize:12, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{pctM.toFixed(0)}%</span>
          </div>
          <div style={{ height:4, background:"#0F172A", borderRadius:3, overflow:"hidden" }}>
            <div style={{ width:`${Math.min(pctM, 100)}%`, height:"100%", background:pctColor(pctM), borderRadius:3, transition:"width 0.5s", opacity:0.6 }}/>
          </div>
        </div>
      </div>
    );
  };

  // ═══ Chart dimensions ═══
  const svgW = 520, svgH = 180, ml = 55, mr = 10, mt = 20, mb = 25;
  const w = svgW - ml - mr, h = svgH - mt - mb;

  // ═══ AuM Daily Bars ═══
  const renderAumBars = () => {
    const barW = w / APRIL_DAYS;
    const maxVal = Math.max(...aumData.days.map(d => Math.max(d.metaDiaAum, d.realDiaAum || 0))) * 1.25 || 1;
    const yScale = (v) => mt + h - (v / maxVal) * h;
    return (
      <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width:"100%", height:180 }}>
        {aumData.days.map(d => (<rect key={`m${d.day}`} x={ml + (d.day - 1) * barW + 1} y={yScale(d.metaDiaAum)} width={barW - 2} height={h - (yScale(d.metaDiaAum) - mt)} rx={2} fill="#3B82F6" opacity={0.12}/>))}
        {aumData.days.filter(d => d.realDiaAum !== null && d.realDiaAum > 0).map(d => {
          const barH = (d.realDiaAum / maxVal) * h;
          const color = d.realDiaAum >= d.metaDiaAum ? "#10B981" : "#EF4444";
          const barY = mt + h - barH;
          return (
            <g key={`r${d.day}`}>
              <rect x={ml + (d.day - 1) * barW + 1} y={barY} width={barW - 2} height={barH} rx={2} fill={color} opacity={0.8}/>
              <text x={ml + (d.day - 0.5) * barW} y={barY - 3} fill={color} fontSize={5.5} fontWeight={700} textAnchor="middle" fontFamily="JetBrains Mono">{formatBRL(d.realDiaAum)}</text>
            </g>
          );
        })}
        {[1, 5, 10, 15, 20, 25, 30].map(d => (<text key={d} x={ml + (d - 0.5) * barW} y={mt + h + 14} fill="#475569" fontSize={7} textAnchor="middle" fontFamily="JetBrains Mono">{d}</text>))}
        {[0, 0.5, 1].map(p => (<text key={p} x={ml - 4} y={yScale(maxVal * p) + 3} fill="#475569" fontSize={6} textAnchor="end" fontFamily="JetBrains Mono">{formatBRL(maxVal * p)}</text>))}
      </svg>
    );
  };

  // ═══ Clientes Daily Bars ═══
  const renderClientesBars = () => {
    const barW = w / APRIL_DAYS;
    const maxVal = Math.max(...aumData.days.map(d => Math.max(d.metaDiaCli, d.realDiaCli || 0))) * 1.3 || 1;
    const yScale = (v) => mt + h - (v / maxVal) * h;
    return (
      <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width:"100%", height:180 }}>
        {aumData.days.map(d => (<rect key={`m${d.day}`} x={ml + (d.day - 1) * barW + 1} y={yScale(d.metaDiaCli)} width={barW - 2} height={h - (yScale(d.metaDiaCli) - mt)} rx={2} fill="#8B5CF6" opacity={0.12}/>))}
        {aumData.days.filter(d => d.realDiaCli !== null && d.realDiaCli > 0).map(d => {
          const barH = (d.realDiaCli / maxVal) * h;
          const color = d.realDiaCli >= d.metaDiaCli ? "#10B981" : "#EF4444";
          const barY = mt + h - barH;
          return (
            <g key={`r${d.day}`}>
              <rect x={ml + (d.day - 1) * barW + 1} y={barY} width={barW - 2} height={barH} rx={2} fill={color} opacity={0.8}/>
              <text x={ml + (d.day - 0.5) * barW} y={barY - 3} fill={color} fontSize={7} fontWeight={700} textAnchor="middle" fontFamily="JetBrains Mono">{d.realDiaCli}</text>
            </g>
          );
        })}
        {[1, 5, 10, 15, 20, 25, 30].map(d => (<text key={d} x={ml + (d - 0.5) * barW} y={mt + h + 14} fill="#475569" fontSize={7} textAnchor="middle" fontFamily="JetBrains Mono">{d}</text>))}
        {[0, 0.5, 1].map(p => (<text key={p} x={ml - 4} y={yScale(maxVal * p) + 3} fill="#475569" fontSize={6} textAnchor="end" fontFamily="JetBrains Mono">{formatNum(maxVal * p)}</text>))}
      </svg>
    );
  };

  // ═══ Leads Donut ═══
  const renderDonut = () => {
    const total = leadsData.total.real || 1;
    const data = allFunnelKeys.map(fk => ({ fk, val: (leadsData[fk]?.real || 0), color: FUNNELS_DISPLAY[fk]?.color || (FUNNELS_DISPLAY[fk]?.color || FUNNELS[fk]?.color) || "#666" }));
    let angle = -90;
    const arcs = data.map(d => {
      const pct = d.val / total;
      const start = angle; angle += pct * 360; const end = angle;
      const largeArc = pct > 0.5 ? 1 : 0;
      const r = 55, cx = 70, cy = 70;
      const x1 = cx + r * Math.cos((start * Math.PI) / 180), y1 = cy + r * Math.sin((start * Math.PI) / 180);
      const x2 = cx + r * Math.cos((end * Math.PI) / 180), y2 = cy + r * Math.sin((end * Math.PI) / 180);
      return { ...d, path: `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${largeArc},1 ${x2},${y2} Z` };
    });
    return (
      <svg viewBox="0 0 140 140" style={{ width:130, height:130 }}>
        {arcs.map(a => <path key={a.fk} d={a.path} fill={a.color} opacity={0.85}/>)}
        <circle cx={70} cy={70} r={32} fill="#1E293B"/>
        <text x={70} y={65} fill="#F8FAFC" fontSize={16} fontWeight={800} textAnchor="middle" fontFamily="JetBrains Mono">{formatNum(leadsData.total.real)}</text>
        <text x={70} y={80} fill="#64748B" fontSize={8} textAnchor="middle" fontFamily="DM Sans">leads</text>
      </svg>
    );
  };

  // ═══ Leads Stacked Bars ═══
  const renderLeadsBars = () => {
    const lW = 700, lH = 280, lml = 45, lmr = 10, lmt = 20, lmb = 25;
    const lw = lW - lml - lmr, lh = lH - lmt - lmb;
    const barW = lw / APRIL_DAYS;
    let maxDay = 0;
    for (let d = 1; d <= dMinus1; d++) { const t = allFunnelKeys.reduce((s, fk) => s + (leadsRealized[d]?.[fk] || 0), 0); if (t > maxDay) maxDay = t; }
    maxDay = maxDay * 1.2 || 1;
    return (
      <svg viewBox={`0 0 ${lW} ${lH}`} style={{ width:"100%", height:280 }}>
        {Array.from({ length: dMinus1 }, (_, i) => {
          const d = i + 1;
          let y = lmt + lh;
          const dayTotal = allFunnelKeys.reduce((s, fk) => s + (leadsRealized[d]?.[fk] || 0), 0);
          const bars = allFunnelKeys.map(fk => {
            const val = leadsRealized[d]?.[fk] || 0;
            const barH = (val / maxDay) * lh;
            y -= barH;
            return <rect key={`${d}-${fk}`} x={lml + (d - 1) * barW + 1} y={y} width={barW - 2} height={barH} fill={FUNNELS_DISPLAY[fk]?.color || (FUNNELS_DISPLAY[fk]?.color || FUNNELS[fk]?.color) || "#666"} opacity={0.75} rx={1}/>;
          });
          return (
            <g key={d}>
              {bars}
              {dayTotal > 0 && <text x={lml + (d - 0.5) * barW} y={lmt + lh - (dayTotal / maxDay) * lh - 4} fill="#CBD5E1" fontSize={8} fontWeight={700} textAnchor="middle" fontFamily="JetBrains Mono">{dayTotal}</text>}
            </g>
          );
        })}
        {[1, 5, 10, 15, 20, 25, 30].map(d => (<text key={d} x={lml + (d - 0.5) * barW} y={lmt + lh + 16} fill="#475569" fontSize={8} textAnchor="middle" fontFamily="JetBrains Mono">{d}</text>))}
      </svg>
    );
  };

  return (
    <div>
      {/* Header */}
      <div style={{ textAlign:"center", marginBottom:20 }}>
        <h2 style={{ margin:0, fontSize:22, fontWeight:800, color:"#F8FAFC", fontFamily:"'DM Sans',sans-serif", letterSpacing:"-0.5px" }}>
          Painel Gerencial — Abril 2026
        </h2>
        <p style={{ margin:"6px 0 0", color:"#64748B", fontSize:12 }}>
          Dados até D-1 ({dMinus1 > 0 ? `${dMinus1.toString().padStart(2, "0")}/04` : "—"}) · {Math.round((dMinus1 / APRIL_DAYS) * 100)}% do mês
        </p>
        <div style={{ maxWidth:400, margin:"12px auto 0", height:4, background:"#334155", borderRadius:2 }}>
          <div style={{ width:`${(dMinus1 / APRIL_DAYS) * 100}%`, height:"100%", background:"linear-gradient(90deg, #3B82F6, #8B5CF6)", borderRadius:2 }}/>
        </div>
      </div>

      {/* View Selector */}
      <div style={{ display:"flex", gap:4, marginBottom:20, background:"#1E293B", borderRadius:10, padding:3, maxWidth:400, margin:"0 auto 20px" }}>
        {[
          { id:"geral", label:"🌐 Geral", color:"#F8FAFC" },
          { id:"digital", label:"💻 Digital", color:"#3B82F6" },
          { id:"mgm", label:"🤝 Prospecção", color:"#F97316" },
        ].map(v => (
          <button key={v.id} onClick={() => setDashView(v.id)} style={{
            flex:1, padding:"10px 14px", borderRadius:8, border:"none", cursor:"pointer", fontSize:12,
            fontWeight:700, fontFamily:"'DM Sans',sans-serif", transition:"all 0.15s",
            background: dashView === v.id ? `${v.color}15` : "transparent",
            color: dashView === v.id ? v.color : "#64748B",
            borderBottom: dashView === v.id ? `2px solid ${v.color}` : "2px solid transparent",
          }}>{v.label}</button>
        ))}
      </div>

      {/* KPI Cards */}
      <div style={{ display:"flex", gap:14, marginBottom:20, flexWrap:"wrap" }}>
        {kpiCard("AuM Realizado", "\u{1F3E6}", aumData.realAum, aumData.metaAteDateAum, aumData.metaMes, pctAumDate, pctAumMes, true)}
        {kpiCard("Clientes", "\u{1F465}", aumData.realCli, aumData.metaAteDateCli, aumData.metaMesCli, pctCliDate, pctCliMes, false)}
        {kpiCard("Total de Leads", "\u{1F4E5}", leadsData.total.real, leadsData.total.metaDate, leadsData.total.metaMes, leadsData.total.pctDate, leadsData.total.pctMes, false)}
        {(() => {
          const tkm = aumData.realCli > 0 ? aumData.realAum / aumData.realCli : 0;
          const tkmMetaDate = aumData.metaAteDateCli > 0 ? aumData.metaAteDateAum / aumData.metaAteDateCli : 0;
          const tkmMetaMes = aumData.metaMesCli > 0 ? aumData.metaMes / aumData.metaMesCli : 0;
          const pD = tkmMetaDate > 0 ? (tkm / tkmMetaDate) * 100 : 0;
          const pM = tkmMetaMes > 0 ? (tkm / tkmMetaMes) * 100 : 0;
          return kpiCard("Ticket Médio", "\u{1F48E}", tkm, tkmMetaDate, tkmMetaMes, pD, pM, true);
        })()}
      </div>

      {/* AuM + Clientes Charts */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
        <div style={{ background:"#1E293B", borderRadius:14, padding:18, border:"1px solid #334155" }}>
          <h4 style={{ margin:"0 0 6px", color:"#F8FAFC", fontSize:13, fontWeight:700, fontFamily:"'DM Sans',sans-serif" }}>{"\u{1F3E6}"} AuM Diário</h4>
          <div style={{ display:"flex", gap:12, marginBottom:6 }}>
            <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:9, color:"#64748B" }}><div style={{ width:8, height:8, background:"#3B82F6", borderRadius:2, opacity:0.15 }}/>Meta</span>
            <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:9, color:"#64748B" }}><div style={{ width:8, height:8, background:"#10B981", borderRadius:2 }}/>Atingido</span>
            <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:9, color:"#64748B" }}><div style={{ width:8, height:8, background:"#EF4444", borderRadius:2 }}/>Abaixo</span>
          </div>
          {renderAumBars()}
        </div>
        <div style={{ background:"#1E293B", borderRadius:14, padding:18, border:"1px solid #334155" }}>
          <h4 style={{ margin:"0 0 6px", color:"#F8FAFC", fontSize:13, fontWeight:700, fontFamily:"'DM Sans',sans-serif" }}>{"\u{1F465}"} Clientes Diário</h4>
          <div style={{ display:"flex", gap:12, marginBottom:6 }}>
            <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:9, color:"#64748B" }}><div style={{ width:8, height:8, background:"#8B5CF6", borderRadius:2, opacity:0.15 }}/>Meta</span>
            <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:9, color:"#64748B" }}><div style={{ width:8, height:8, background:"#10B981", borderRadius:2 }}/>Atingido</span>
            <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:9, color:"#64748B" }}><div style={{ width:8, height:8, background:"#EF4444", borderRadius:2 }}/>Abaixo</span>
          </div>
          {renderClientesBars()}
        </div>
      </div>

      {/* Leads Section */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
        {/* Donut + breakdown */}
        <div style={{ background:"#1E293B", borderRadius:14, padding:18, border:"1px solid #334155" }}>
          <h4 style={{ margin:"0 0 14px", color:"#F8FAFC", fontSize:13, fontWeight:700, fontFamily:"'DM Sans',sans-serif" }}>{"\u{1F50D}"} Leads por Funil</h4>
          <div style={{ display:"flex", justifyContent:"center", marginBottom:16 }}>
            {renderDonut()}
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {allFunnelKeys.map(fk => {
              const d = leadsData[fk]; if (!d) return null;
              const color = FUNNELS_DISPLAY[fk]?.color || FUNNELS[fk]?.color || "#666";
              return (
                <div key={fk}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                    <div style={{ width:10, height:10, borderRadius:3, background:color, flexShrink:0 }}/>
                    <span style={{ color:"#CBD5E1", fontSize:12, fontWeight:600, flex:1 }}>{FUNNELS_DISPLAY[fk]?.name || FUNNELS_DISPLAY[fk]?.name || FUNNELS[fk]?.name || fk}</span>
                    <span style={{ color:"#F8FAFC", fontSize:16, fontWeight:800, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(d.real)}</span>
                  </div>
                  {/* Meta até a data */}
                  <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:3 }}>
                    <div style={{ flex:1, height:5, background:"#0F172A", borderRadius:3, overflow:"hidden" }}>
                      <div style={{ width:`${Math.min(d.pctDate, 100)}%`, height:"100%", background:pctColor(d.pctDate), borderRadius:3 }}/>
                    </div>
                    <span style={{ color:pctColor(d.pctDate), fontSize:10, fontWeight:700, fontFamily:"'JetBrains Mono',monospace", minWidth:32, textAlign:"right" }}>{d.pctDate.toFixed(0)}%</span>
                    <span style={{ color:"#475569", fontSize:8, minWidth:60 }}>até a data</span>
                  </div>
                  {/* Meta do mês */}
                  <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                    <div style={{ flex:1, height:3, background:"#0F172A", borderRadius:3, overflow:"hidden" }}>
                      <div style={{ width:`${Math.min(d.pctMes, 100)}%`, height:"100%", background:pctColor(d.pctMes), borderRadius:3, opacity:0.5 }}/>
                    </div>
                    <span style={{ color:pctColor(d.pctMes), fontSize:10, fontWeight:700, fontFamily:"'JetBrains Mono',monospace", minWidth:32, textAlign:"right", opacity:0.7 }}>{d.pctMes.toFixed(0)}%</span>
                    <span style={{ color:"#475569", fontSize:8, minWidth:60 }}>do mês</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stacked bars */}
        <div style={{ background:"#1E293B", borderRadius:14, padding:18, border:"1px solid #334155" }}>
          <h4 style={{ margin:"0 0 6px", color:"#F8FAFC", fontSize:13, fontWeight:700, fontFamily:"'DM Sans',sans-serif" }}>{"\u{1F4C5}"} Leads Diários por Funil</h4>
          <div style={{ display:"flex", gap:14, marginBottom:8 }}>
            {allFunnelKeys.map(fk => (
              <span key={fk} style={{ display:"flex", alignItems:"center", gap:4, fontSize:9, color:"#64748B" }}>
                <div style={{ width:8, height:8, borderRadius:2, background:FUNNELS_DISPLAY[fk]?.color || (FUNNELS_DISPLAY[fk]?.color || FUNNELS[fk]?.color) || "#666" }}/>{FUNNELS_DISPLAY[fk]?.name || FUNNELS_DISPLAY[fk]?.name || FUNNELS_DISPLAY[fk]?.name || FUNNELS[fk]?.name || fk}
              </span>
            ))}
          </div>
          {renderLeadsBars()}
        </div>
      </div>

      {/* Summary Table */}
      <div style={{ background:"#1E293B", borderRadius:14, overflow:"hidden", border:"1px solid #334155" }}>
        <div style={{ padding:"14px 20px", borderBottom:"1px solid #334155" }}>
          <h4 style={{ margin:0, color:"#F8FAFC", fontSize:13, fontWeight:700, fontFamily:"'DM Sans',sans-serif" }}>{"\u{1F4CB}"} Resumo por Funil</h4>
        </div>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:"#0F172A" }}>
              <th style={{ padding:"10px 16px", textAlign:"left", color:"#64748B", fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:1 }}>Funil</th>
              <th style={{ padding:"10px 10px", textAlign:"right", color:"#64748B", fontSize:9, fontWeight:700 }}>Meta Leads (data)</th>
              <th style={{ padding:"10px 10px", textAlign:"right", color:"#64748B", fontSize:9, fontWeight:700 }}>Meta Leads (mês)</th>
              <th style={{ padding:"10px 10px", textAlign:"right", color:"#64748B", fontSize:9, fontWeight:700 }}>Real Leads</th>
              <th style={{ padding:"10px 10px", textAlign:"center", color:"#64748B", fontSize:9, fontWeight:700 }}>% Data</th>
              <th style={{ padding:"10px 10px", textAlign:"center", color:"#64748B", fontSize:9, fontWeight:700 }}>% Mês</th>
              <th style={{ padding:"10px 10px", textAlign:"right", color:"#64748B", fontSize:9, fontWeight:700 }}>Meta AuM</th>
            </tr>
          </thead>
          <tbody>
            {allFunnelKeys.map(fk => {
              const d = leadsData[fk]; if (!d) return null;
              const color = FUNNELS_DISPLAY[fk]?.color || FUNNELS[fk]?.color || "#666";
              const funnelAum = fk === "mgm" ? mgmAum : (digitalAum * (funnelProportions[fk] || 0));
              return (
                <tr key={fk} style={{ borderBottom:"1px solid #33415544" }}>
                  <td style={{ padding:"12px 16px" }}><div style={{ display:"flex", alignItems:"center", gap:8 }}><div style={{ width:10, height:10, borderRadius:3, background:color }}/><span style={{ color:"#E2E8F0", fontSize:13, fontWeight:600 }}>{FUNNELS_DISPLAY[fk]?.name || FUNNELS_DISPLAY[fk]?.name || FUNNELS_DISPLAY[fk]?.name || FUNNELS[fk]?.name || fk}</span></div></td>
                  <td style={{ padding:"10px 10px", textAlign:"right", color:"#94A3B8", fontSize:13, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(d.metaDate)}</td>
                  <td style={{ padding:"10px 10px", textAlign:"right", color:"#64748B", fontSize:13, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(d.metaMes)}</td>
                  <td style={{ padding:"10px 10px", textAlign:"right", color:"#F8FAFC", fontSize:14, fontWeight:700, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(d.real)}</td>
                  <td style={{ padding:"10px 10px", textAlign:"center" }}><span style={{ padding:"3px 10px", borderRadius:6, fontSize:12, fontWeight:700, fontFamily:"'JetBrains Mono',monospace", background:pctColor(d.pctDate)+"18", color:pctColor(d.pctDate) }}>{d.pctDate.toFixed(0)}%</span></td>
                  <td style={{ padding:"10px 10px", textAlign:"center" }}><span style={{ padding:"3px 10px", borderRadius:6, fontSize:11, fontWeight:600, fontFamily:"'JetBrains Mono',monospace", background:pctColor(d.pctMes)+"10", color:pctColor(d.pctMes), opacity:0.8 }}>{d.pctMes.toFixed(0)}%</span></td>
                  <td style={{ padding:"10px 10px", textAlign:"right", color:"#94A3B8", fontSize:13, fontFamily:"'JetBrains Mono',monospace" }}>{formatBRL(funnelAum)}</td>
                </tr>
              );
            })}
            {/* Total row */}
            <tr style={{ background:"#0F172A" }}>
              <td style={{ padding:"12px 16px", color:"#F8FAFC", fontSize:13, fontWeight:700 }}>Total</td>
              <td style={{ padding:"10px 10px", textAlign:"right", color:"#94A3B8", fontSize:13, fontWeight:600, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(leadsData.total.metaDate)}</td>
              <td style={{ padding:"10px 10px", textAlign:"right", color:"#64748B", fontSize:13, fontWeight:600, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(leadsData.total.metaMes)}</td>
              <td style={{ padding:"10px 10px", textAlign:"right", color:"#F8FAFC", fontSize:14, fontWeight:800, fontFamily:"'JetBrains Mono',monospace" }}>{formatNum(leadsData.total.real)}</td>
              <td style={{ padding:"10px 10px", textAlign:"center" }}><span style={{ padding:"3px 10px", borderRadius:6, fontSize:12, fontWeight:700, fontFamily:"'JetBrains Mono',monospace", background:pctColor(leadsData.total.pctDate)+"18", color:pctColor(leadsData.total.pctDate) }}>{leadsData.total.pctDate.toFixed(0)}%</span></td>
              <td style={{ padding:"10px 10px", textAlign:"center" }}><span style={{ padding:"3px 10px", borderRadius:6, fontSize:11, fontWeight:600, fontFamily:"'JetBrains Mono',monospace", background:pctColor(leadsData.total.pctMes)+"10", color:pctColor(leadsData.total.pctMes), opacity:0.8 }}>{leadsData.total.pctMes.toFixed(0)}%</span></td>
              <td style={{ padding:"10px 10px", textAlign:"right", color:"#94A3B8", fontSize:13, fontWeight:600, fontFamily:"'JetBrains Mono',monospace" }}>{formatBRL(totalAum)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
function PrintButton() {
  const handlePrint = () => {
    const style = document.createElement('style');
    style.textContent = '@media print { body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; } .no-print { display: none !important; } }';
    document.head.appendChild(style);
    window.print();
    setTimeout(() => document.head.removeChild(style), 500);
  };
  return (
    <button onClick={handlePrint} className="no-print" style={{
      position:"fixed", bottom:20, right:20, zIndex:999, padding:"12px 20px", borderRadius:12,
      border:"none", cursor:"pointer", background:"linear-gradient(135deg, #3B82F6, #8B5CF6)",
      color:"#FFF", fontSize:12, fontWeight:700, fontFamily:"'DM Sans',sans-serif",
      boxShadow:"0 4px 20px rgba(59,130,246,0.4)", display:"flex", alignItems:"center", gap:8,
    }}>
      🖨️ Imprimir / Exportar
    </button>
  );
}

function ExpandableChart({ title, children }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div style={{ position:"relative" }}>
      <button onClick={() => setExpanded(!expanded)} style={{
        position:"absolute", top:8, right:8, zIndex:10, padding:"4px 8px", borderRadius:6,
        border:"1px solid #334155", background:"#0F172A", cursor:"pointer", color:"#64748B", fontSize:10,
      }}>{expanded ? "⊟ Reduzir" : "⊞ Expandir"}</button>
      {expanded && (
        <div onClick={() => setExpanded(false)} style={{
          position:"fixed", top:0, left:0, right:0, bottom:0, zIndex:100,
          background:"rgba(0,0,0,0.85)", display:"flex", alignItems:"center", justifyContent:"center", padding:40,
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            background:"#1E293B", borderRadius:16, padding:24, width:"90vw", maxHeight:"90vh", overflow:"auto",
            border:"1px solid #334155", boxShadow:"0 20px 60px rgba(0,0,0,0.5)",
          }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
              <h3 style={{ margin:0, color:"#F8FAFC", fontSize:16, fontWeight:700 }}>{title}</h3>
              <button onClick={() => setExpanded(false)} style={{ background:"none", border:"none", color:"#64748B", fontSize:18, cursor:"pointer" }}>✕</button>
            </div>
            <div style={{ transform:"scale(1)", transformOrigin:"top left" }}>{children}</div>
          </div>
        </div>
      )}
      {!expanded && children}
    </div>
  );
}

function PermGuard({ allowed, label, children }) {
  if (allowed) return children;
  return (
    <div style={{ position:"relative" }}>
      <div style={{ pointerEvents:"none", opacity:0.5, filter:"grayscale(20%)" }}>{children}</div>
      <div style={{
        position:"absolute", top:8, right:8, background:"#EF444422", border:"1px solid #EF444444",
        borderRadius:8, padding:"4px 12px", display:"flex", alignItems:"center", gap:6, zIndex:10,
      }}>
        <span style={{ fontSize:10 }}>🔒</span>
        <span style={{ color:"#EF4444", fontSize:10, fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>{label || "Sem permissão"}</span>
      </div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState({ id:1, nome:"Admin", perfil:"admin" });
  const [tab, setTab] = useState("planning");
  const [dateExpanded, setDateExpanded] = useState(false);

  const [macro, setMacro] = useState(buildDefaultMacro);
  useMemo(() => syncMacroGlobals(macro), [macro]);

  const [digitalAum, setDigitalAum] = useState(128310000);
  const [mgmAum, setMgmAum] = useState(30000000);
  const totalAum = digitalAum + mgmAum;
  const [funnelProportions, setFunnelProportions] = useState({ ...DEFAULT_PROPORTIONS });
  const [selectedDay, setSelectedDay] = useState(() => {
    const now = new Date();
    if (now.getFullYear() === 2026 && now.getMonth() === 3) return Math.min(now.getDate(), 30);
    return 29;
  });
  const dMinus1 = Math.max(0, selectedDay - 1);
  const [salesRealized, setSalesRealized] = useState(() => {
    const i = {}; for (let d=1;d<=APRIL_DAYS;d++) i[d]={aum:0,clientes:0,digitalAum:0,digitalCli:0,mgmAum:0,mgmCli:0};
    const sheet = {"1": {"digitalAum": 400000, "digitalCli": 1, "mgmAum": 0, "mgmCli": 0}, "2": {"digitalAum": 6759001, "digitalCli": 9, "mgmAum": 70000, "mgmCli": 1}, "3": {"digitalAum": 7786000, "digitalCli": 9, "mgmAum": 0, "mgmCli": 0}, "4": {"digitalAum": 10610000, "digitalCli": 12, "mgmAum": 3300000, "mgmCli": 3}, "5": {"digitalAum": 4307000, "digitalCli": 6, "mgmAum": 90000, "mgmCli": 1}, "6": {"digitalAum": 16011000, "digitalCli": 5, "mgmAum": 0, "mgmCli": 0}, "7": {"digitalAum": 0, "digitalCli": 0, "mgmAum": 0, "mgmCli": 0}, "8": {"digitalAum": 5100000, "digitalCli": 2, "mgmAum": 0, "mgmCli": 0}, "9": {"digitalAum": 2550000, "digitalCli": 5, "mgmAum": 200000, "mgmCli": 2}, "10": {"digitalAum": 14885000, "digitalCli": 11, "mgmAum": 700000, "mgmCli": 1}, "11": {"digitalAum": 16005000, "digitalCli": 14, "mgmAum": 3005000, "mgmCli": 2}, "12": {"digitalAum": 23027000, "digitalCli": 11, "mgmAum": 600000, "mgmCli": 1}, "13": {"digitalAum": 12722100, "digitalCli": 11, "mgmAum": 587100, "mgmCli": 1}, "14": {"digitalAum": 0, "digitalCli": 0, "mgmAum": 0, "mgmCli": 0}, "15": {"digitalAum": 0, "digitalCli": 0, "mgmAum": 0, "mgmCli": 0}, "16": {"digitalAum": 5167000, "digitalCli": 7, "mgmAum": 2495000, "mgmCli": 3}, "17": {"digitalAum": 11628671, "digitalCli": 7, "mgmAum": 628671, "mgmCli": 2}, "18": {"digitalAum": 17100000, "digitalCli": 8, "mgmAum": 0, "mgmCli": 0}, "19": {"digitalAum": 2670000, "digitalCli": 5, "mgmAum": 40000, "mgmCli": 1}, "20": {"digitalAum": 6350000, "digitalCli": 11, "mgmAum": 1550000, "mgmCli": 3}, "21": {"digitalAum": 1700000, "digitalCli": 2, "mgmAum": 0, "mgmCli": 0}, "22": {"digitalAum": 0, "digitalCli": 0, "mgmAum": 0, "mgmCli": 0}, "23": {"digitalAum": 8011000, "digitalCli": 12, "mgmAum": 0, "mgmCli": 0}, "24": {"digitalAum": 7310000, "digitalCli": 7, "mgmAum": 600000, "mgmCli": 1}, "25": {"digitalAum": 21034000, "digitalCli": 7, "mgmAum": 19637355, "mgmCli": 3}, "26": {"digitalAum": 10870000, "digitalCli": 6, "mgmAum": 0, "mgmCli": 0}, "27": {"digitalAum": 3630000, "digitalCli": 8, "mgmAum": 1140000, "mgmCli": 2}, "28": {"digitalAum": 500000, "digitalCli": 1, "mgmAum": 0, "mgmCli": 0}, "29": {"digitalAum": 0, "digitalCli": 0, "mgmAum": 0, "mgmCli": 0}, "30": {"digitalAum": 0, "digitalCli": 0, "mgmAum": 0, "mgmCli": 0}};
    Object.entries(sheet).forEach(([d,v]) => { i[d] = {...i[d], ...v, aum: (v.digitalAum||0)+(v.mgmAum||0), clientes: (v.digitalCli||0)+(v.mgmCli||0) }; });
    return i;
  });
  const [leadsRealized, setLeadsRealized] = useState(() => {
    const i = {}; for (let d=1;d<=APRIL_DAYS;d++) i[d]={aplicacao:0,sessao:0,leadmagnet:0,mgm:0};
    const sheet = {"1":{"aplicacao":24,"sessao":4,"leadmagnet":5},"2":{"aplicacao":28,"sessao":23,"leadmagnet":42},"3":{"aplicacao":31,"sessao":28,"leadmagnet":21},"4":{"aplicacao":33,"sessao":16,"leadmagnet":16},"5":{"aplicacao":36,"sessao":13,"leadmagnet":40},"6":{"aplicacao":41,"sessao":15,"leadmagnet":25},"7":{"aplicacao":39,"sessao":4,"leadmagnet":7},"8":{"aplicacao":23,"sessao":5,"leadmagnet":7},"9":{"aplicacao":46,"sessao":17,"leadmagnet":58},"10":{"aplicacao":36,"sessao":24,"leadmagnet":13},"11":{"aplicacao":34,"sessao":46,"leadmagnet":17},"12":{"aplicacao":29,"sessao":42,"leadmagnet":50},"13":{"aplicacao":31,"sessao":29,"leadmagnet":37},"14":{"aplicacao":21,"sessao":22,"leadmagnet":23},"15":{"aplicacao":19,"sessao":11,"leadmagnet":17},"16":{"aplicacao":30,"sessao":20,"leadmagnet":59},"17":{"aplicacao":30,"sessao":19,"leadmagnet":23},"18":{"aplicacao":31,"sessao":55,"leadmagnet":22},"19":{"aplicacao":36,"sessao":76,"leadmagnet":30},"20":{"aplicacao":26,"sessao":64,"leadmagnet":22},"21":{"aplicacao":41,"sessao":42,"leadmagnet":17},"22":{"aplicacao":41,"sessao":11,"leadmagnet":19},"23":{"aplicacao":30,"sessao":15,"leadmagnet":54},"24":{"aplicacao":43,"sessao":22,"leadmagnet":50},"25":{"aplicacao":43,"sessao":22,"leadmagnet":48},"26":{"aplicacao":50,"sessao":9,"leadmagnet":25},"27":{"aplicacao":31,"sessao":20,"leadmagnet":17},"28":{"aplicacao":22,"sessao":5,"leadmagnet":10},"29":{"aplicacao":24,"sessao":0,"leadmagnet":25}};
    Object.entries(sheet).forEach(([d,v]) => { i[d] = {...i[d], ...v}; });
    return i;
  });
  const [funnelReal, setFunnelReal] = useState(() => {
    const i = {}; ["total","aplicacao","sessao","leadmagnet"].forEach(k => { i[k]={contato:0,rm:0,rr:0,noshow:0}; }); return i;
  });
  const [ganttActions, setGanttActions] = useState([
    { id: 1, name: "Meta Ads — Aplicação", channel: "mp", funnel: "aplicacao", startDay: 1, endDay: 30 },
    { id: 2, name: "Meta Ads — Sessão Estratégica", channel: "mp", funnel: "sessao", startDay: 1, endDay: 30 },
    { id: 3, name: "Meta Ads — Lead Magnet", channel: "mp", funnel: "leadmagnet", startDay: 1, endDay: 30 },
    { id: 4, name: "Inbound — Aplicação", channel: "inbound", funnel: "aplicacao", startDay: 1, endDay: 7 },
    { id: 5, name: "Inbound — Sessão", channel: "inbound", funnel: "sessao", startDay: 8, endDay: 21 },
    { id: 6, name: "Inbound — Lead Magnet", channel: "inbound", funnel: "leadmagnet", startDay: 22, endDay: 30 },
    { id: 7, name: "Social Perene — Aplicação", channel: "social", funnel: "aplicacao", startDay: 1, endDay: 30 },
    { id: 8, name: "Social Perene — Sessão", channel: "social", funnel: "sessao", startDay: 1, endDay: 30 },
    { id: 9, name: "Social Burst 1 — LM", channel: "social", funnel: "leadmagnet", startDay: 3, endDay: 5 },
    { id: 10, name: "Social Burst 2 — LM", channel: "social", funnel: "leadmagnet", startDay: 14, endDay: 16 },
    { id: 11, name: "Social Burst 3 — LM", channel: "social", funnel: "leadmagnet", startDay: 24, endDay: 26 },
    { id: 12, name: "Orgânico — Aplicação", channel: "organico", funnel: "aplicacao", startDay: 1, endDay: 30 },
    { id: 13, name: "Orgânico — Sessão", channel: "organico", funnel: "sessao", startDay: 1, endDay: 30 },
    { id: 14, name: "Orgânico — Lead Magnet", channel: "organico", funnel: "leadmagnet", startDay: 1, endDay: 30 },
  ]);
  const [capacityData, setCapacityData] = useState({"2026-03-30":{"capTotal":60,"capNovos":35,"capFup":13,"reuFup":3,"reuNovos":51},"2026-03-31":{"capTotal":60,"capNovos":35,"capFup":13,"reuFup":3,"reuNovos":24},"2026-04-01":{"capTotal":60,"capNovos":35,"capFup":13,"reuFup":3,"reuNovos":44},"2026-04-02":{"capTotal":60,"capNovos":35,"capFup":13,"reuFup":1,"reuNovos":25},"2026-04-03":{"capTotal":60,"capNovos":35,"capFup":13,"reuFup":2,"reuNovos":45}});
  // Google Sheets sync
  const sheets = useSheetSync();
  const handleSheetSync = () => sheets.sync({ setSalesRealized, setLeadsRealized, setCapacityData });

  const [tabsOrder, setTabsOrder] = useState([
    { id:"macro", label:"⚙️ Gerenciamento Macro" },
    { id:"planning", label:"🎯 Planejamento" },
    { id:"channels", label:"📊 Canais" },
    { id:"gantt", label:"🗓️ Gantt" },
    { id:"schedule", label:"📅 Cronograma Diário" },
    { id:"consolidation", label:"🏦 Consolidação AuM" },
    { id:"capacity", label:"📋 Capacity Closers" },
    { id:"sales", label:"💼 Acomp. Vendas" },
    { id:"leads", label:"👥 Acomp. Leads" },
    { id:"funis", label:"🔻 Funis" },
    { id:"dashboard", label:"📊 Painel Gerencial" },
  ]);

  if (!user) return <LoginScreen onLogin={setUser} />;
  const perms = PERFIS[user.perfil];
  const sp = { selectedDay, dMinus1, totalAum, digitalAum, mgmAum, funnelProportions };

  return (
    <AuthContext.Provider value={{ user, perms, logout: () => setUser(null) }}>
    <div style={{ minHeight:"100vh", background:"#0F172A", color:"#F8FAFC", fontFamily:"'DM Sans', sans-serif", padding:"24px 20px" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');*{box-sizing:border-box}input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{opacity:1}::-webkit-scrollbar{height:6px;width:6px}::-webkit-scrollbar-track{background:#0F172A}::-webkit-scrollbar-thumb{background:#334155;border-radius:3px}`}</style>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom:28, display:"flex", alignItems:"center", gap:14, position:"relative" }}>
          <div style={{ width:44, height:44, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", background:"linear-gradient(135deg, #3B82F6, #8B5CF6)", fontSize:22 }}>📊</div>
          <div style={{ flex:1 }}>
            <h1 style={{ margin:0, fontSize:24, fontWeight:700, letterSpacing:"-0.5px" }}>Planejamento de Marketing</h1>
            <p style={{ margin:0, color:"#64748B", fontSize:13 }}>Abril 2026 — Planejamento dinâmico por funil e canal</p>
          </div>

          {/* User Badge */}
          <div style={{
            display:"flex", alignItems:"center", gap:8, padding:"8px 14px", borderRadius:10,
            background:"#0F172A", border:`1px solid ${perms.color}33`,
          }}>
            <span style={{ fontSize:16 }}>{perms.icon}</span>
            <div>
              <div style={{ color:perms.color, fontSize:12, fontWeight:700, fontFamily:"'DM Sans',sans-serif", lineHeight:1 }}>{user.nome}</div>
              <div style={{ color:"#64748B", fontSize:9, fontFamily:"'DM Sans',sans-serif" }}>{perms.label}</div>
            </div>
            <button onClick={() => setUser(null)} style={{
              padding:"4px 8px", borderRadius:6, border:"1px solid #334155", background:"transparent",
              color:"#64748B", fontSize:9, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", marginLeft:4,
            }}>Sair</button>
          </div>

          {/* Date Widget */}
          <div style={{ position:"relative" }}>
            <button onClick={() => setDateExpanded(!dateExpanded)} style={{
              display:"flex", alignItems:"center", gap:10, padding:"10px 16px", borderRadius:12,
              border:"1px solid #334155", background:"#1E293B", cursor:"pointer", transition:"all 0.2s",
              outline: dateExpanded ? "2px solid #3B82F6" : "none",
            }}>
              <span style={{ fontSize:16 }}>📅</span>
              <div style={{ textAlign:"left" }}>
                <div style={{ color:"#64748B", fontSize:9, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif", lineHeight:1 }}>Hoje</div>
                <div style={{ color:"#3B82F6", fontSize:16, fontWeight:700, fontFamily:"'JetBrains Mono',monospace", lineHeight:1.2 }}>{selectedDay.toString().padStart(2,"0")}/04</div>
              </div>
              <div style={{ width:1, height:28, background:"#334155" }}/>
              <div style={{ textAlign:"left" }}>
                <div style={{ color:"#64748B", fontSize:9, textTransform:"uppercase", letterSpacing:1, fontFamily:"'DM Sans',sans-serif", lineHeight:1 }}>D-1</div>
                <div style={{ color:"#F59E0B", fontSize:16, fontWeight:700, fontFamily:"'JetBrains Mono',monospace", lineHeight:1.2 }}>{dMinus1>0?`${dMinus1.toString().padStart(2,"0")}/04`:"—"}</div>
              </div>
              <svg width="12" height="12" viewBox="0 0 12 12" style={{ marginLeft:4, transform:dateExpanded?"rotate(180deg)":"rotate(0deg)", transition:"transform 0.2s" }}>
                <path d="M2 4L6 8L10 4" stroke="#64748B" strokeWidth="2" fill="none" strokeLinecap="round"/>
              </svg>
            </button>
            {dateExpanded && (
              <div style={{ position:"absolute", top:"100%", right:0, marginTop:8, zIndex:100, background:"#1E293B", borderRadius:14, padding:18, border:"1px solid #334155", boxShadow:"0 12px 40px rgba(0,0,0,0.4)", width:310 }}>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
                  <span style={{ color:"#F8FAFC", fontSize:14, fontWeight:700 }}>Abril 2026</span>
                  <button onClick={()=>{const n=new Date();if(n.getFullYear()===2026&&n.getMonth()===3)setSelectedDay(Math.min(n.getDate(),30));}} style={{ padding:"4px 10px", borderRadius:6, border:"1px solid #334155", background:"#0F172A", color:"#3B82F6", fontSize:10, fontWeight:600, cursor:"pointer" }}>Hoje (auto)</button>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(7, 1fr)", gap:3 }}>
                  {["S","T","Q","Q","S","S","D"].map((wd,i)=>(<div key={i} style={{ textAlign:"center", padding:"4px 0", color:"#475569", fontSize:9, fontWeight:700 }}>{wd}</div>))}
                  {Array.from({length:2},(_,i)=><div key={`e${i}`}/>)}
                  {Array.from({length:APRIL_DAYS},(_,i)=>{const d=i+1,isSel=d===selectedDay,isDm1=d===dMinus1,isSun=new Date(2026,3,d).getDay()===0,isSat=new Date(2026,3,d).getDay()===6,isPast=d<selectedDay;return(
                    <button key={d} onClick={()=>{setSelectedDay(d);setDateExpanded(false);}} style={{ padding:"7px 2px", borderRadius:7, border:"none", cursor:"pointer", fontFamily:"'JetBrains Mono',monospace", fontSize:12, fontWeight:isSel?800:500, transition:"all 0.12s", position:"relative", background:isSel?"#3B82F6":isDm1?"#F59E0B22":isPast?"#0F172A":"transparent", color:isSel?"#FFF":isDm1?"#F59E0B":isSun?"#EF4444":isSat?"#F59E0B88":isPast?"#94A3B8":"#64748B", outline:isDm1&&!isSel?"1.5px solid #F59E0B44":"none", outlineOffset:-1 }}>{d}{isSel&&<div style={{ position:"absolute",bottom:1,left:"50%",transform:"translateX(-50%)",width:3,height:3,borderRadius:"50%",background:"#FFF" }}/>}</button>
                  );})}
                </div>
                <div style={{ marginTop:10, paddingTop:8, borderTop:"1px solid #334155", textAlign:"center" }}>
                  <span style={{ color:"#94A3B8", fontSize:10 }}>Hoje: <strong style={{ color:"#3B82F6" }}>{selectedDay.toString().padStart(2,"0")}/04</strong> · D-1: <strong style={{ color:"#F59E0B" }}>{dMinus1>0?`${dMinus1.toString().padStart(2,"0")}/04`:"—"}</strong> · {DAY_NAMES_APR[selectedDay]}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <Tabs tabs={tabsOrder} active={tab} onChange={setTab} onReorder={setTabsOrder} />
        <PrintButton />

        {/* Google Sheets Sync */}
        <div style={{
          display:"flex", alignItems:"center", gap:12, padding:"10px 16px", marginBottom:16,
          background:"#1E293B", borderRadius:10, border: sheets.lastSync ? "1px solid #10B98133" : "1px solid #334155",
        }}>
          <span style={{ fontSize:16 }}>📗</span>
          <div style={{ flex:1 }}>
            <span style={{ color:"#CBD5E1", fontSize:12, fontWeight:600 }}>Planilha Google</span>
            {sheets.lastSync && <span style={{ color:"#475569", fontSize:10, marginLeft:8 }}>Sync: {sheets.lastSync.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})} · {sheets.summary?.totalLeads || 0} leads · {formatBRL(sheets.summary?.totalAum || 0)}</span>}
            {sheets.error && <span style={{ color:"#EF4444", fontSize:10, marginLeft:8 }}>{sheets.error}</span>}
          </div>
          <button disabled={sheets.loading} onClick={handleSheetSync} style={{
            padding:"7px 16px", borderRadius:8, border:"none", cursor: sheets.loading ? "wait" : "pointer",
            background: sheets.loading ? "#334155" : "#10B981", color:"#FFF", fontSize:11, fontWeight:700,
            fontFamily:"'DM Sans',sans-serif",
          }}>
            {sheets.loading ? "⏳ Sincronizando..." : sheets.lastSync ? "🔄 Atualizar" : "📥 Importar Planilha"}
          </button>
        </div>

        {tab==="macro" && (
          <PermGuard allowed={perms.canEditPlanning} label="Somente Admin pode editar o Gerenciamento Macro">
            <MacroTab macro={macro} setMacro={setMacro} />
          </PermGuard>
        )}
        {tab==="planning" && (
          <PermGuard allowed={perms.canEditPlanning} label="Somente Admin pode editar o planejamento">
            <PlanningTab digitalAum={digitalAum} setDigitalAum={setDigitalAum} mgmAum={mgmAum} setMgmAum={setMgmAum} totalAum={totalAum} funnelProportions={funnelProportions} setFunnelProportions={setFunnelProportions} />
          </PermGuard>
        )}
        {tab==="channels" && <ChannelsTab totalAum={digitalAum} funnelProportions={funnelProportions} />}
        {tab==="gantt" && (
          <PermGuard allowed={perms.canEditGantt} label="Somente Admin pode editar o Gantt">
            <GanttTab actions={ganttActions} setActions={setGanttActions} />
          </PermGuard>
        )}
        {tab==="schedule" && (
          <PermGuard allowed={perms.canEditSchedule} label="Somente Admin pode editar o cronograma">
            <ScheduleTab totalAum={digitalAum} funnelProportions={funnelProportions} />
          </PermGuard>
        )}
        {tab==="consolidation" && <ConsolidationTab totalAum={totalAum} digitalAum={digitalAum} mgmAum={mgmAum} salesRealized={salesRealized} />}
        {tab==="capacity" && (
          <PermGuard allowed={perms.canEditRealized} label="Somente Admin e Gestor podem editar">
            <CapacityTab selectedDay={selectedDay} capacityData={capacityData} setCapacityData={setCapacityData} />
          </PermGuard>
        )}
        {tab==="sales" && (
          <PermGuard allowed={perms.canEditRealized} label="Somente Admin e Gestor podem editar realizados">
            <SalesTrackingTab {...sp} digitalAum={digitalAum} mgmAum={mgmAum} realized={salesRealized} setRealized={setSalesRealized} />
          </PermGuard>
        )}
        {tab==="leads" && (
          <PermGuard allowed={perms.canEditRealized} label="Somente Admin e Gestor podem editar realizados">
            <LeadsTrackingTab {...sp} digitalAum={digitalAum} mgmAum={mgmAum} realized={leadsRealized} setRealized={setLeadsRealized} />
          </PermGuard>
        )}
        {tab==="funis" && (
          <PermGuard allowed={perms.canEditRealized} label="Somente Admin e Gestor podem editar realizados">
            <FunisTab {...sp} salesRealized={salesRealized} leadsRealized={leadsRealized} funnelReal={funnelReal} setFunnelReal={setFunnelReal} />
          </PermGuard>
        )}
        {tab==="dashboard" && <DashboardTab {...sp} digitalAum={digitalAum} mgmAum={mgmAum} salesRealized={salesRealized} leadsRealized={leadsRealized} />}
      </div>
    </div>
    </AuthContext.Provider>
  );
}
