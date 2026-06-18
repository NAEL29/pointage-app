import { useEffect, useState } from "react"
import api from "../../api/axios"

export default function AdminEmployes() {
  const [employes, setEmployes] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ nom: "", prenom: "", email: "", password: "", poste: "", telephone: "", role: "EMPLOYE" })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")

  const fetchEmployes = () => {
    setLoading(true)
    api.get("/admin/users")
      .then(res => setEmployes(res.data))
      .catch(() => setError("Failed to load employees."))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchEmployes() }, [])

  const handleAdd = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError("")
    try {
      await api.post("/auth/register", form)
      setShowForm(false)
      setForm({ nom: "", prenom: "", email: "", password: "", poste: "", telephone: "", role: "EMPLOYE" })
      fetchEmployes() // refresh the list after adding
    } catch (err) {
      setError(err.response?.data || "Failed to add employee.")
    } finally {
      setSubmitting(false)
    }
  }

  const filtered = employes.filter(e =>
    `${e.nom} ${e.prenom} ${e.email}`.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex flex-col gap-6 max-w-5xl">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold text-[#1a1c1b]">Employees</h2>
          <p className="text-[#3f4944] mt-1">Manage your workforce.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#005440] text-white rounded-xl text-sm font-semibold hover:bg-[#086b53] transition-colors">
          <span className="material-symbols-outlined text-lg">person_add</span>
          Add Employee
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
          {error}
        </div>
      )}

      {showForm && (
        <div className="bg-white rounded-xl shadow-level-1 p-6">
          <h3 className="text-lg font-bold text-[#1a1c1b] mb-6">New Employee</h3>
          <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              ["nom", "Last Name"], ["prenom", "First Name"],
              ["email", "Email"], ["password", "Password"],
              ["poste", "Position"], ["telephone", "Phone"],
            ].map(([field, label]) => (
              <div key={field}>
                <label className="block text-xs font-semibold text-[#3f4944] uppercase tracking-wider mb-2">{label}</label>
                <input
                  type={field === "password" ? "password" : field === "email" ? "email" : "text"}
                  value={form[field]} onChange={e => setForm({ ...form, [field]: e.target.value })}
                  required={["nom","prenom","email","password"].includes(field)}
                  className="w-full bg-[#f4f4f2] rounded-xl border-none px-4 py-3 text-sm text-[#1a1c1b] focus:ring-2 focus:ring-[#84d6b9] outline-none"
                />
              </div>
            ))}
            <div>
              <label className="block text-xs font-semibold text-[#3f4944] uppercase tracking-wider mb-2">Role</label>
              <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}
                className="w-full bg-[#f4f4f2] rounded-xl border-none px-4 py-3 text-sm text-[#1a1c1b] focus:ring-2 focus:ring-[#84d6b9] outline-none">
                <option value="EMPLOYE">Employee</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
            <div className="md:col-span-2 flex gap-3 justify-end pt-2">
              <button type="button" onClick={() => setShowForm(false)}
                className="px-4 py-2.5 bg-[#eeeeec] text-[#1a1c1b] rounded-xl text-sm font-semibold hover:bg-[#e8e8e6] transition-colors">
                Cancel
              </button>
              <button type="submit" disabled={submitting}
                className="px-4 py-2.5 bg-[#005440] text-white rounded-xl text-sm font-semibold hover:bg-[#086b53] transition-colors disabled:opacity-60">
                {submitting ? "Adding..." : "Add Employee"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-level-1 overflow-hidden">
        <div className="p-6 border-b border-[#bec9c3]/20 flex flex-col md:flex-row gap-4 md:items-center justify-between">
          <h3 className="text-lg font-bold text-[#1a1c1b]">All Employees</h3>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#bec9c3] text-lg">search</span>
            <input type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search employees..."
              className="bg-[#f4f4f2] rounded-xl border-none pl-10 pr-4 py-2.5 text-sm text-[#1a1c1b] placeholder:text-[#bec9c3] focus:ring-2 focus:ring-[#84d6b9] outline-none w-64" />
          </div>
        </div>

        {loading ? (
          <div className="py-16 text-center">
            <p className="text-[#3f4944] text-sm">Loading employees...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center">
            <span className="material-symbols-outlined text-4xl text-[#bec9c3]">groups</span>
            <p className="text-[#3f4944] mt-3 text-sm">
              {employes.length === 0 ? "No employees yet. Add one using the form above." : "No employees match your search."}
            </p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="bg-[#f4f4f2] text-left">
                <th className="px-6 py-3 text-xs font-semibold text-[#3f4944] uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-xs font-semibold text-[#3f4944] uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-xs font-semibold text-[#3f4944] uppercase tracking-wider">Position</th>
                <th className="px-6 py-3 text-xs font-semibold text-[#3f4944] uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-xs font-semibold text-[#3f4944] uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#bec9c3]/20">
              {filtered.map(emp => (
                <tr key={emp.id} className="hover:bg-[#f4f4f2]/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#005440]/10 flex items-center justify-center text-[#005440] font-bold text-sm">
                        {emp.prenom?.[0]}{emp.nom?.[0]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#1a1c1b]">{emp.prenom} {emp.nom}</p>
                        <p className="text-xs text-[#6f7a74]">{emp.telephone || "—"}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#3f4944]">{emp.email}</td>
                  <td className="px-6 py-4 text-sm text-[#3f4944]">{emp.poste || "—"}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${
                      emp.role === "ADMIN"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-[#005440]/10 text-[#005440]"
                    }`}>
                      {emp.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${
                      emp.actif ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}>
                      {emp.actif ? "Active" : "Inactive"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
