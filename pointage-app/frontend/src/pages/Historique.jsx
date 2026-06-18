import { useEffect, useState } from "react"
import api from "../api/axios"

export default function Historique() {
  const [pointages, setPointages] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get("/pointage/historique").then(r => setPointages(r.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const statusStyle = (statut) => ({
    PRESENT: "bg-[#0f6e56]/20 text-[#005440]",
    RETARD: "bg-[#ffdad6]/70 text-[#ba1a1a]",
    ABSENT: "bg-[#eeeeec] text-[#3f4944]",
  }[statut] || "bg-[#eeeeec] text-[#3f4944]")

  const duration = (p) => {
    if (!p.heureEntree || !p.heureSortie) return p.heureEntree ? "Active" : "--"
    const diff = (new Date(p.heureSortie) - new Date(p.heureEntree)) / 3600000
    return `${Math.floor(diff)}h ${Math.round((diff % 1) * 60)}m`
  }

  return (
    <div className="flex flex-col gap-6 max-w-5xl">
      <div>
        <h2 className="text-3xl font-bold text-[#1a1c1b]">Attendance History</h2>
        <p className="text-[#3f4944] mt-1">Your complete check-in and check-out record.</p>
      </div>

      <div className="bg-white rounded-xl shadow-level-1 overflow-hidden">
        <div className="p-6 border-b border-[#bec9c3]/20 flex justify-between items-center">
          <h3 className="text-lg font-bold text-[#1a1c1b]">All Records</h3>
          <span className="text-xs font-semibold text-[#3f4944] bg-[#eeeeec] px-3 py-1 rounded-full">
            {pointages.length} entries
          </span>
        </div>

        {loading ? (
          <div className="py-16 text-center text-[#3f4944] text-sm">Loading...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#f4f4f2]/50">
                  {["Date", "Check In", "Check Out", "Duration", "Status"].map(h => (
                    <th key={h} className="py-4 px-6 text-xs font-semibold text-[#3f4944] uppercase tracking-wider border-b border-[#bec9c3]/20">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#bec9c3]/10">
                {pointages.map(p => (
                  <tr key={p.id} className="hover:bg-[#f4f4f2]/30 transition-colors group">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#eeeeec] flex items-center justify-center text-[#3f4944] group-hover:bg-[#005440]/10 group-hover:text-[#005440] transition-colors">
                          <span className="material-symbols-outlined text-lg">calendar_today</span>
                        </div>
                        <span className="text-sm font-semibold">
                          {new Date(p.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-[#1a1c1b]">
                      {p.heureEntree ? new Date(p.heureEntree).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) : "--"}
                    </td>
                    <td className="py-4 px-6 text-sm text-[#1a1c1b]">
                      {p.heureSortie ? new Date(p.heureSortie).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) : "--"}
                    </td>
                    <td className="py-4 px-6 text-sm text-[#3f4944]">{duration(p)}</td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold ${statusStyle(p.statut)}`}>
                        {p.statut || "—"}
                      </span>
                    </td>
                  </tr>
                ))}
                {pointages.length === 0 && (
                  <tr><td colSpan={5} className="py-16 text-center text-[#3f4944] text-sm">No records found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
