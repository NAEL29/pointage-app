import { useState } from "react"
import api from "../../api/axios"

export default function AdminQRCode() {
  const [qrImage, setQrImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [generated, setGenerated] = useState(false)

  const generer = async () => {
    setLoading(true)
    try {
      const response = await api.post("/admin/qrcode/generer", {}, { responseType: "blob" })
      const url = URL.createObjectURL(response.data)
      setQrImage(url)
      setGenerated(true)
    } catch {
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div>
        <h2 className="text-3xl font-bold text-[#1a1c1b]">QR Code Generator</h2>
        <p className="text-[#3f4944] mt-1">Generate the daily QR code for employee check-in.</p>
      </div>

      <div className="bg-white rounded-xl shadow-level-1 p-8 flex flex-col items-center gap-6">
        {qrImage ? (
          <>
            <div className="p-4 bg-white rounded-xl border border-[#bec9c3]/30 shadow-sm">
              <img src={qrImage} alt="QR Code" className="w-64 h-64" />
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-[#0f6e56]/10 rounded-xl border border-[#005440]/20">
              <span className="material-symbols-outlined text-[#005440] text-lg">check_circle</span>
              <span className="text-sm font-semibold text-[#005440]">QR Code active — valid for 8 hours</span>
            </div>
            <div className="flex gap-3">
              <button onClick={generer} disabled={loading}
                className="flex items-center gap-2 px-4 py-2.5 bg-[#eeeeec] text-[#1a1c1b] rounded-xl text-sm font-semibold hover:bg-[#e8e8e6] transition-colors">
                <span className="material-symbols-outlined text-lg">refresh</span>
                Regenerate
              </button>
              <a href={qrImage} download="qrcode.png"
                className="flex items-center gap-2 px-4 py-2.5 bg-[#005440] text-white rounded-xl text-sm font-semibold hover:bg-[#086b53] transition-colors">
                <span className="material-symbols-outlined text-lg">download</span>
                Download
              </a>
            </div>
          </>
        ) : (
          <>
            <div className="w-64 h-64 bg-[#f4f4f2] rounded-xl border-2 border-dashed border-[#bec9c3] flex flex-col items-center justify-center gap-3">
              <span className="material-symbols-outlined text-5xl text-[#bec9c3]">qr_code_2</span>
              <p className="text-sm text-[#3f4944]">No QR code generated</p>
            </div>
            <p className="text-sm text-[#3f4944] text-center max-w-sm">
              Generate a new QR code each day. Employees scan it during check-in to validate their attendance.
            </p>
            <button onClick={generer} disabled={loading}
              className="flex items-center gap-2 px-6 py-3 bg-[#005440] text-white rounded-xl text-sm font-semibold hover:bg-[#086b53] transition-colors disabled:opacity-60 active:scale-[0.98]">
              <span className="material-symbols-outlined text-lg">qr_code_2</span>
              {loading ? "Generating..." : "Generate QR Code"}
            </button>
          </>
        )}
      </div>

      <div className="bg-[#f4f4f2] rounded-xl p-5 flex items-start gap-4">
        <span className="material-symbols-outlined text-[#3f4944] mt-0.5">info</span>
        <div>
          <p className="text-sm font-semibold text-[#1a1c1b]">How it works</p>
          <p className="text-sm text-[#3f4944] mt-1">
            Each generated QR code is valid for 8 hours. Generating a new one automatically deactivates the previous one. Display this code at the office entrance for employees to scan.
          </p>
        </div>
      </div>
    </div>
  )
}
