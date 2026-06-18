import { Outlet, useLocation } from "react-router-dom"
import Sidebar from "./Sidebar"
import TopBar from "./TopBar"
import BottomNav from "./BottomNav"

const titles = {
  "/dashboard": "Dashboard",
  "/pointage": "Check-in",
  "/historique": "Attendance History",
  "/conges": "Leave Requests",
  "/admin/dashboard": "Admin Overview",
  "/admin/conges": "Leave Management",
  "/admin/employes": "Employees",
  "/admin/qrcode": "QR Code Generator",
}

export default function Layout() {
  const { pathname } = useLocation()
  return (
    <div className="min-h-screen bg-[#f9f9f7] text-[#1a1c1b] antialiased">
      <Sidebar />
      <TopBar title={titles[pathname] || "Pointage"} />
      <main className="md:ml-64 mt-16 p-4 md:p-8 pb-24 md:pb-8 min-h-[calc(100vh-4rem)] overflow-y-auto">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
