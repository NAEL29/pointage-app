import { useAuth } from "../store/AuthContext"

export default function TopBar({ title }) {
  const { user } = useAuth()

  return (
    <header className="fixed top-0 right-0 w-full md:w-[calc(100%-16rem)] h-16 bg-[#f9f9f7]/80 backdrop-blur-md shadow-sm z-40 flex justify-between items-center px-8">
      <div className="md:hidden">
        <h1 className="text-xl font-extrabold text-[#005440]">Pointage</h1>
      </div>
      <div className="hidden md:block">
        <p className="text-sm font-semibold text-[#3f4944]">{title}</p>
      </div>
      <div className="flex items-center gap-3 ml-auto">
        <button className="text-[#3f4944] hover:text-[#005440] transition-all p-2 rounded-full hover:bg-[#eeeeec]">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <div className="w-px h-6 bg-[#bec9c3]/30" />
        <div className="w-9 h-9 rounded-full bg-[#0f6e56]/30 flex items-center justify-center border border-[#bec9c3]/30">
          <span className="text-sm font-bold text-[#005440]">
            {user?.prenom?.[0]}{user?.nom?.[0]}
          </span>
        </div>
      </div>
    </header>
  )
}
