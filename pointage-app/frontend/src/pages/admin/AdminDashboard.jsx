import { useEffect, useState } from "react"
import api from "../../api/axios"

export default function AdminDashboard() {
  const [pointages, setPointages] = useState([])
  const [conges, setConges] = useState([])

  useEffect(() => {
    api.get("/pointage/admin/tous").then(r => setPointages(r.data)).catch(() => {})
    api.get("/conge/admin/tous").then(r => setConges(r.data)).catch(() => {})
  }, [])

  const today = pointages.filter(p => new Date(p.date).toDateString() === new Date().toDateString())
  const presents = today.filter(p => p.statut === "PRESENT" || p.statut === "RETARD").length
  const retards = today.filter(p => p.statut === "RETARD").length
  const enAttente = conges.filter(c => c.statut === "EN_ATTENTE").length

  const kpis = [
    { label: "Total Pointages", value: pointages.length, icon: "groups", color: "bg-[#0f6e56]/20 text-[#005440]" },
    { label: "Present Today", value: presents, icon: "how_to_reg", color: "bg-[#0f6e56]/20 text-[#005440]" },
    { label: "Late Today", value: retards, icon: "timer", color: "bg-[#ffdad6]/70 text-[#ba1a1a]" },
    { label: "Pending Leave", value: enAttente, icon: "event_busy", color: "bg-[#dde3eb] text-[#595f66]" },
  ]

  const recentActivity = [...pointages]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 8)

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-[#1a1c1b]">Overview</h2>
          <p className="text-[#3f4944] mt-1">Today's attendance and workforce status.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-[#eeeeec] text-[#1a1c1b] text-sm font-semibold rounded-xl">
            <span className="material-symbols-outlined text-lg">calendar_month</span>
            {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(k => (
          <div key={k.label} className="glass-panel rounded-xl p-5 shadow-level-1 hover-scale flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg ${k.color}`}>
                <span className="material-symbols-outlined icon-fill">{k.icon}</span>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#3f4944] mb-1">{k.label}</p>
              <h3 className="text-3xl font-bold text-[#1a1c1b]">{k.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Chart placeholder */}
        <div className="lg:col-span-2 glass-panel rounded-xl p-6 shadow-level-1 flex flex-col h-80">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-[#1a1c1b]">Weekly Attendance</h3>
          </div>
          <div className="flex-1 flex items-end justify-around gap-2 pb-6">
            {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => {
              const heights = [95, 88, 92, 85, 78]
              return (
                <div key={day} className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-full bg-[#eeeeec] rounded-t-lg relative" style={{ height: "160px" }}>
                    <div className="absolute bottom-0 w-full bg-[#005440] rounded-t-lg transition-all hover:bg-[#086b53]"
                      style={{ height: `${heights[i]}%` }} />
                  </div>
                  <span className="text-xs font-semibold text-[#3f4944]">{day}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Recent activity */}
        <div className="glass-panel rounded-xl p-6 shadow-level-1 flex flex-col h-80">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-[#1a1c1b]">Recent Activity</h3>
          </div>
          <div className="flex-1 overflow-y-auto space-y-3">
            {recentActivity.map(p => (
              <div key={p.id} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#0f6e56]/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[#086b53] text-sm">login</span>
                </div>
                <div>
                  <p className="text-sm text-[#1a1c1b]">
                    <span className="font-semibold">User</span> checked {p.heureSortie ? "out" : "in"}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] text-[#6f7a74]">
                      {new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      p.statut === "RETARD" ? "bg-[#ffdad6]/70 text-[#ba1a1a]" : "bg-[#0f6e56]/10 text-[#005440]"
                    }`}>{p.statut}</span>
                  </div>
                </div>
              </div>
            ))}
            {recentActivity.length === 0 && (
              <p className="text-sm text-[#3f4944] text-center mt-8">No activity yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
