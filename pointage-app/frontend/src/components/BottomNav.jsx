import { NavLink } from "react-router-dom"
import { useAuth } from "../store/AuthContext"

export default function BottomNav() {
  const { user } = useAuth()
  return (
    <nav className="md:hidden fixed bottom-0 w-full bg-[#f9f9f7]/90 backdrop-blur-xl border-t border-[#bec9c3]/20 flex justify-around items-center h-16 px-4 z-50">
      <NavLink to="/dashboard" className={({ isActive }) =>
        `flex flex-col items-center gap-1 ${isActive ? "text-[#005440]" : "text-[#3f4944]/70"}`}>
        <span className="material-symbols-outlined text-xl">dashboard</span>
        <span className="text-[10px] font-semibold">Home</span>
      </NavLink>
      <NavLink to="/historique" className={({ isActive }) =>
        `flex flex-col items-center gap-1 ${isActive ? "text-[#005440]" : "text-[#3f4944]/70"}`}>
        <span className="material-symbols-outlined text-xl">calendar_today</span>
        <span className="text-[10px] font-semibold">History</span>
      </NavLink>
      <div className="relative -top-4">
        <NavLink to="/pointage">
          <button className="w-14 h-14 bg-[#005440] text-white rounded-full shadow-level-2 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform btn-pulse">
            <span className="material-symbols-outlined text-2xl">fingerprint</span>
          </button>
        </NavLink>
      </div>
      <NavLink to="/conges" className={({ isActive }) =>
        `flex flex-col items-center gap-1 ${isActive ? "text-[#005440]" : "text-[#3f4944]/70"}`}>
        <span className="material-symbols-outlined text-xl">beach_access</span>
        <span className="text-[10px] font-semibold">Leave</span>
      </NavLink>
      <NavLink to={user?.role === "ADMIN" ? "/admin/dashboard" : "/dashboard"}
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 ${isActive ? "text-[#005440]" : "text-[#3f4944]/70"}`}>
        <span className="material-symbols-outlined text-xl">person</span>
        <span className="text-[10px] font-semibold">Profile</span>
      </NavLink>
    </nav>
  )
}
