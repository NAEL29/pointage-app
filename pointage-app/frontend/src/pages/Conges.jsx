import { useEffect, useState } from "react"
import api from "../api/axios"

export default function Conges() {
  const [conges, setConges] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ dateDebut: "", dateFin: "", type: "ANNUEL", motif: "" })
  const [submitting, setSubmitting] = useState(false)

  const fetchConges = () => {
    api.get("/conge/mes-conges").then(r => setConges(r.data)).catch(() => {}).finally(() => setLoading(false))
  }

  useEffect(() => { fetchConges() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await api.post("/conge", form)
      setShowForm(false)
      setForm({ dateDebut: "", dateFin: "", type: "ANNUEL", motif: "" })
      fetchConges()
    } catch {
    } finally {
      setSubmitting(false)
    }
  }

  const statusStyle = (s) => ({
    EN_ATTENTE: "bg-[#dde3eb] text-[#595f66]",
    VALIDE: "bg-[#0f6e56]/20 text-[#005440]",
    REFUSE: "bg-[#ffdad6]/70 text-[#ba1a1a]",
  }[s] || "bg-[#eeeeec] text-[#3f4944]")

  const statusLabel = (s) => ({ EN_ATTENTE: "Pending", VALIDE: "Approved", REFUSE: "Refused" }[s] || s)

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold text-[#1a1c1b]">Leave Requests</h2>
          <p className="text-[#3f4944] mt-1">Manage your time-off requests.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#005440] text-white rounded-xl text-sm font-semibold hover:bg-[#086b53] transition-colors active:scale-[0.98]">
          <span className="material-symbols-outlined text-lg">add</span>
          New Request
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-level-1 p-6">
          <h3 className="text-lg font-bold text-[#1a1c1b] mb-6">New Leave Request</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#3f4944] uppercase tracking-wider mb-2">Start Date</label>
              <input type="date" value={form.dateDebut} onChange={e => setForm({ ...form, dateDebut: e.target.value })} required
                className="w-full bg-[#f4f4f2] rounded-xl border-none px-4 py-3 text-sm text-[#1a1c1b] focus:ring-2 focus:ring-[#84d6b9] outline-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3f4944] uppercase tracking-wider mb-2">End Date</label>
              <input type="date" value={form.dateFin} onChange={e => setForm({ ...form, dateFin: e.target.value })} required
                className="w-full bg-[#f4f4f2] rounded-xl border-none px-4 py-3 text-sm text-[#1a1c1b] focus:ring-2 focus:ring-[#84d6b9] outline-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3f4944] uppercase tracking-wider mb-2">Type</label>
              <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
                className="w-full bg-[#f4f4f2] rounded-xl border-none px-4 py-3 text-sm text-[#1a1c1b] focus:ring-2 focus:ring-[#84d6b9] outline-none">
                <option value="ANNUEL">Annual Leave</option>
                <option value="MALADIE">Sick Leave</option>
                <option value="EXCEPTIONNEL">Exceptional Leave</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3f4944] uppercase tracking-wider mb-2">Reason</label>
              <input type="text" value={form.motif} onChange={e => setForm({ ...form, motif: e.target.value })}
                placeholder="Optional reason..."
                className="w-full bg-[#f4f4f2] rounded-xl border-none px-4 py-3 text-sm text-[#1a1c1b] placeholder:text-[#bec9c3] focus:ring-2 focus:ring-[#84d6b9] outline-none" />
            </div>
            <div className="md:col-span-2 flex gap-3 justify-end pt-2">
              <button type="button" onClick={() => setShowForm(false)}
                className="px-4 py-2.5 bg-[#eeeeec] text-[#1a1c1b] rounded-xl text-sm font-semibold hover:bg-[#e8e8e6] transition-colors">
                Cancel
              </button>
              <button type="submit" disabled={submitting}
                className="px-4 py-2.5 bg-[#005440] text-white rounded-xl text-sm font-semibold hover:bg-[#086b53] transition-colors disabled:opacity-60">
                {submitting ? "Submitting..." : "Submit Request"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* List */}
      <div className="bg-white rounded-xl shadow-level-1 overflow-hidden">
        <div className="p-6 border-b border-[#bec9c3]/20 flex justify-between items-center">
          <h3 className="text-lg font-bold text-[#1a1c1b]">My Requests</h3>
          <span className="text-xs font-semibold text-[#3f4944] bg-[#eeeeec] px-3 py-1 rounded-full">{conges.length} total</span>
        </div>
        {loading ? (
          <div className="py-16 text-center text-[#3f4944] text-sm">Loading...</div>
        ) : conges.length === 0 ? (
          <div className="py-16 text-center">
            <span className="material-symbols-outlined text-4xl text-[#bec9c3]">beach_access</span>
            <p className="text-[#3f4944] mt-3 text-sm">No leave requests yet</p>
          </div>
        ) : (
          <div className="divide-y divide-[#bec9c3]/10">
            {conges.map(c => (
              <div key={c.id} className="p-6 flex items-center justify-between hover:bg-[#f4f4f2]/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#eeeeec] flex items-center justify-center text-[#3f4944]">
                    <span className="material-symbols-outlined text-lg">beach_access</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1a1c1b]">
                      {new Date(c.dateDebut).toLocaleDateString("en-US", { month: "short", day: "numeric" })} —{" "}
                      {new Date(c.dateFin).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </p>
                    <p className="text-xs text-[#3f4944] mt-0.5">{c.type} {c.motif ? `· ${c.motif}` : ""}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle(c.statut)}`}>
                  {statusLabel(c.statut)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
