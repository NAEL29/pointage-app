import { useState, useEffect } from "react"
import api from "../api/axios"

export default function Pointage() {
  const [clock, setClock] = useState("")
  const [dateStr, setDateStr] = useState("")
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null)
  const [message, setMessage] = useState("")
  const [qrCode, setQrCode] = useState("")
  const [checkedIn, setCheckedIn] = useState(false)

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      setClock(now.toLocaleTimeString("fr-FR"))
      setDateStr(now.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }))
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    api.get("/pointage/historique").then(r => {
      const today = r.data.find(p => new Date(p.date).toDateString() === new Date().toDateString())
      if (today?.heureEntree && !today?.heureSortie) setCheckedIn(true)
    }).catch(() => {})
  }, [])

  const handlePointer = async () => {
    if (!qrCode.trim()) {
      setStatus("error")
      setMessage("Please enter the QR code displayed at the office.")
      return
    }
    setLoading(true)
    setStatus(null)

    const pos = await new Promise(res =>
      navigator.geolocation
        ? navigator.geolocation.getCurrentPosition(
            p => res({ latitude: p.coords.latitude, longitude: p.coords.longitude }),
            () => res({ latitude: 33.5731, longitude: -7.5898 })
          )
        : res({ latitude: 33.5731, longitude: -7.5898 })
    )

    try {
      await api.post("/pointage", { qrCode, ...pos })
      setStatus("success")
      setMessage(checkedIn ? "Clock-out recorded successfully!" : "Check-in recorded successfully!")
      setCheckedIn(!checkedIn)
      setQrCode("")
    } catch (err) {
      setStatus("error")
      setMessage(err.response?.data?.message || "Failed. Verify your location and QR code.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center max-w-5xl mx-auto gap-6">
      {/* Header */}
      <div className="text-center mb-4 w-full max-w-2xl">
        <p className="text-xs font-semibold text-[#3f4944]/70 uppercase tracking-widest mb-2">{dateStr}</p>
        <h2 className="text-5xl font-extrabold text-[#1a1c1b] tracking-tight font-mono">{clock}</h2>
        <p className="text-[#3f4944] mt-4 max-w-md mx-auto">
          Ready to {checkedIn ? "end" : "start"} your shift? Ensure location services are enabled.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full">
        {/* Status card */}
        <div className="md:col-span-4 glass-panel rounded-xl p-6 shadow-level-1 flex flex-col items-center text-center justify-center min-h-[200px]">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${checkedIn ? "bg-[#0f6e56]/20" : "bg-[#eeeeec]"}`}>
            <span className={`material-symbols-outlined text-3xl ${checkedIn ? "text-[#005440] icon-fill" : "text-[#6f7a74]"}`}>
              {checkedIn ? "check_circle" : "schedule"}
            </span>
          </div>
          <h3 className="text-xl font-bold text-[#1a1c1b]">
            {checkedIn ? "Currently Checked In" : "Not Checked In"}
          </h3>
          <p className="text-sm text-[#3f4944] mt-2">
            {checkedIn ? "Click the button to clock out." : "Shift starts at 09:00 AM"}
          </p>
          <div className={`mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border ${
            checkedIn ? "bg-[#0f6e56]/10 border-[#005440]/20" : "bg-[#e8e8e6] border-[#bec9c3]/30"
          }`}>
            <div className={`w-2 h-2 rounded-full ${checkedIn ? "bg-[#005440]" : "bg-[#6f7a74]"}`} />
            <span className="text-xs font-semibold text-[#3f4944]">
              {checkedIn ? "Status: Active" : "Status: Pending"}
            </span>
          </div>
        </div>

        {/* Main action */}
        <div className="md:col-span-8 glass-panel rounded-xl p-10 shadow-level-2 flex flex-col items-center justify-center min-h-[400px] border border-[#005440]/10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{ backgroundImage: "radial-gradient(#086b53 2px, transparent 2px)", backgroundSize: "24px 24px" }} />

          {status && (
            <div className={`mb-6 w-full max-w-sm px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 z-10 ${
              status === "success"
                ? "bg-[#0f6e56]/20 text-[#005440] border border-[#005440]/20"
                : "bg-[#ffdad6] text-[#93000a]"
            }`}>
              <span className="material-symbols-outlined text-lg">
                {status === "success" ? "check_circle" : "error"}
              </span>
              {message}
            </div>
          )}

          {/* QR input */}
          <div className="w-full max-w-sm mb-8 z-10">
            <label className="block text-xs font-semibold text-[#3f4944] uppercase tracking-wider mb-2">
              QR Code
            </label>
            <input
              type="text" value={qrCode}
              onChange={e => setQrCode(e.target.value)}
              placeholder="Scan or enter QR code..."
              className="w-full bg-white border border-[#bec9c3]/40 rounded-xl px-4 py-3 text-sm text-[#1a1c1b] placeholder:text-[#bec9c3] focus:ring-2 focus:ring-[#84d6b9] outline-none"
            />
          </div>

          {/* Big button */}
          <button
            onClick={handlePointer}
            disabled={loading}
            className={`relative z-10 w-48 h-48 rounded-full text-white shadow-2xl flex flex-col items-center justify-center gap-3 transition-transform duration-300 hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#84d6b9]/50 disabled:opacity-60 btn-pulse ${
              checkedIn ? "bg-[#3a4d48]" : "bg-[#005440]"
            }`}
          >
            <span className="material-symbols-outlined text-5xl icon-fill">fingerprint</span>
            <span className="text-xl font-bold tracking-wide">
              {loading ? "Processing..." : checkedIn ? "Clock Out" : "Check In"}
            </span>
          </button>

          <div className="mt-8 flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-[#e2e3e1] z-10">
            <span className="material-symbols-outlined text-[#005440] text-lg">location_on</span>
            <span className="text-xs font-semibold text-[#3f4944]">GPS detected automatically</span>
          </div>
        </div>
      </div>
    </div>
  )
}
