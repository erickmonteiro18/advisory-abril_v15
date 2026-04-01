import { useState, useCallback } from 'react'

export function useSheetSync() {
  const [loading, setLoading] = useState(false)
  const [lastSync, setLastSync] = useState(null)
  const [error, setError] = useState(null)
  const [summary, setSummary] = useState(null)

  const sync = useCallback(async ({ setSalesRealized, setLeadsRealized, setCapacityData }) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/sheets-sync?_t=${Date.now()}`, { cache: 'no-store' })
      const data = await res.json()
      if (!res.ok || !data.success) {
        setError(data.error || 'Erro ao sincronizar')
        setLoading(false)
        return false
      }

      // Vendas (Digital + Prospecção Consultor)
      if (data.vendas && setSalesRealized) {
        setSalesRealized(prev => {
          const next = { ...prev }
          Object.entries(data.vendas).forEach(([day, v]) => {
            next[day] = {
              ...next[day],
              aum: (v.digitalAum || 0) + (v.mgmAum || 0),
              clientes: (v.digitalCli || 0) + (v.mgmCli || 0),
              digitalAum: v.digitalAum || 0,
              digitalCli: v.digitalCli || 0,
              mgmAum: v.mgmAum || 0,
              mgmCli: v.mgmCli || 0,
            }
          })
          return next
        })
      }

      // Leads (inclui Prospecção Consultor)
      if (data.leads && setLeadsRealized) {
        setLeadsRealized(prev => {
          const next = { ...prev }
          Object.entries(data.leads).forEach(([day, v]) => {
            next[day] = {
              ...next[day],
              aplicacao: v.aplicacao || 0,
              sessao: v.sessao || 0,
              leadmagnet: v.leadmagnet || 0,
              mgm: v.mgm || 0,
            }
          })
          return next
        })
      }

      // Capacity
      if (data.capacity && setCapacityData) {
        setCapacityData(prev => {
          const next = { ...prev }
          Object.entries(data.capacity).forEach(([key, v]) => {
            next[key] = { ...v }
          })
          return next
        })
      }

      setSummary(data.summary)
      setLastSync(new Date())
      setLoading(false)
      return true
    } catch (err) {
      setError('Erro de conexão: ' + err.message)
      setLoading(false)
      return false
    }
  }, [])

  return { sync, loading, lastSync, error, summary }
}
