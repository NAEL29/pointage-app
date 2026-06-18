import { useAuth } from "../store/AuthContext"
import { useEffect, useState } from "react"
import api from "../api/axios"
import { useNavigate } from "react-router-dom"

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [pointages, setPointages] = useState([])
  const heure = new Date().getHours()
  const salut = heure < 12 ? "Good morning" : heure < 18 ? "Good afternoon" : "Good evening"
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  })

  useEffect(() => {
    api.get("/pointage/historique").then(r => setPointages(r.data)).catch(() => {})
  }, [])

  const todayPointage = pointages.find(p =>
    new Date(p.date).toDateString() === new Date().toDateString()
  )

  const statusStyle = (statut) => ({
    PRESENT: "bg-[#0f6e56]/20 text-[#005440]",
    RETARD: "bg-[#ffdad6]/70 text-[#ba1a1a]",
    ABSENT: "bg-[#eeeeec] text-[#3f4944]",
  }[statut] || "bg-[#eeeeec] text-[#3f4944]")

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-[#1a1c1b]">{salut}, {user?.prenom} 👋</h2>
          <p className="text-[#3f4944] mt-1">{today}</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-[#f4f4f2] rounded-xl border border-[#bec9c3]/30 text-sm text-[#3f4944]">
          <span className="material-symbols-outlined text-lg">schedule</span>
          {new Date().toLocaleDateString("en-US")}
        </div>
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Current status */}
        <div className="md:col-span-4 bg-white rounded-xl shadow-level-1 p-6 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute -right-12 -top-12 w-40 h-40 bg-[#0f6e56]/20 rounded-full blur-3xl group-hover:bg-[#0f6e56]/30 transition-colors" />
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-semibold text-[#3f4944] uppercase tracking-wider">Current Status</h3>
              <span className="px-3 py-1 bg-[#0f6e56]/20 text-[#005440] text-xs font-semibold rounded-full flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#005440]" /> Online
              </span>
            </div>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-5xl font-extrabold text-[#1a1c1b]">
                {todayPointage?.heureEntree
                  ? new Date(todayPointage.heureEntree).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
                  : "--:--"}
              </span>
            </div>
            <p className="text-[#3f4944] text-sm">
              {todayPointage ? "Checked in today" : "Not checked in yet"}
            </p>
          </div>
          <button onClick={() => navigate("/pointage")}
            className="mt-8 w-full py-3 bg-[#eeeeec] rounded-xl text-sm font-semibold text-[#1a1c1b] hover:bg-[#e8e8e6] transition-colors flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-lg">fingerprint</span>
            {todayPointage?.heureEntree && !todayPointage?.heureSortie ? "Clock Out" : "Clock In"}
          </button>
        </div>

        {/* Leave balance */}
        <div className="md:col-span-4 bg-white rounded-xl shadow-level-1 p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xs font-semibold text-[#3f4944] uppercase tracking-wider">Leave Balance</h3>
            <button onClick={() => navigate("/conges")} className="text-[#005440] hover:bg-[#005440]/10 p-1.5 rounded-lg transition-colors">
              <span className="material-symbols-outlined text-lg">open_in_new</span>
            </button>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path className="text-[#e2e3e1]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                <path className="text-[#005440]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="75, 100" strokeLinecap="round" strokeWidth="3" />
              </svg>
              <span className="absolute text-2xl font-bold text-[#1a1c1b]">12</span>
            </div>
            <div>
              <p className="text-lg font-semibold text-[#1a1c1b]">Days Available</p>
              <p className="text-sm text-[#3f4944] mt-1">Out of 20 total</p>
            </div>
          </div>
          <div className="mt-6 flex gap-3">
            {[["Sick", "4"], ["Vacation", "8"]].map(([label, val]) => (
              <div key={label} className="flex-1 bg-[#f4f4f2] rounded-lg p-3 text-center border border-[#bec9c3]/20">
                <p className="text-xs text-[#3f4944] mb-1">{label}</p>
                <p className="text-lg font-semibold text-[#1a1c1b]">{val}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <div onClick={() => navigate("/conges")}
            className="bg-[#005440] text-white rounded-xl shadow-level-2 p-6 flex-1 flex flex-col justify-center relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300 cursor-pointer">
            <div className="absolute inset-0 opacity-10 pointer-events-none"
              style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "16px 16px" }} />
            <h3 className="text-xl font-bold mb-2 relative z-10">Request Leave</h3>
            <p className="text-[#84d6b9] text-sm mb-4 relative z-10">Plan your next time off quickly.</p>
            <span className="bg-white text-[#005440] text-xs font-semibold px-4 py-2 rounded-lg w-max flex items-center gap-2 relative z-10">
              New Request <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </span>
          </div>
          {todayPointage?.statut === "RETARD" && (
            <div className="bg-[#ffdad6]/50 rounded-xl p-4 flex items-start gap-3 border border-[#ba1a1a]/10">
              <span className="material-symbols-outlined text-[#ba1a1a] mt-0.5">schedule</span>
              <div>
                <p className="text-sm font-semibold text-[#1a1c1b]">Late Arrival</p>
                <p className="text-xs text-[#3f4944] mt-1">You were marked late today.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recent activity table */}
      <div className="bg-white rounded-xl shadow-level-1 overflow-hidden">
        <div className="p-6 border-b border-[#bec9c3]/20 flex justify-between items-center">
          <h3 className="text-xl font-bold text-[#1a1c1b]">Recent Activity</h3>
          <button onClick={() => navigate("/historique")} className="text-sm font-semibold text-[#005440] hover:text-[#086b53] transition-colors">
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#f4f4f2]/50">
                {["Date", "Type", "Status", ""].map(h => (
                  <th key={h} className="py-4 px-6 text-xs font-semibold text-[#3f4944] uppercase tracking-wider border-b border-[#bec9c3]/20">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#bec9c3]/10">
              {pointages.slice(0, 5).map((p) => (
                <tr key={p.id} className="hover:bg-[#f4f4f2]/30 transition-colors group">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#eeeeec] flex items-center justify-center text-[#3f4944] group-hover:bg-[#005440]/10 group-hover:text-[#005440] transition-colors">
                        <span className="material-symbols-outlined text-lg">login</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{new Date(p.date).toLocaleDateString("en-US")}</p>
                        <p className="text-xs text-[#3f4944]">
                          {p.heureEntree ? new Date(p.heureEntree).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) : "--"}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm">{p.heureSortie ? "Completed Shift" : "Clock In"}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold ${statusStyle(p.statut)}`}>
                      {p.statut}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="text-[#3f4944] hover:text-[#005440] transition-colors opacity-0 group-hover:opacity-100 p-2">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
              {pointages.length === 0 && (
                <tr><td colSpan={4} className="py-12 text-center text-[#3f4944] text-sm">No activity yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
