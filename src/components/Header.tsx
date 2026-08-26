import { Bell, Search, UserCircle2 } from "lucide-react";

function Header() {
  return (
    <header className="border-b border-white/10 bg-slate-950/50 px-4 py-4 backdrop-blur-xl md:px-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            ERP Machines Maintenance AI
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Monitor machine data, maintenance status, breakdown records, and AI chat responses.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-slate-300 md:flex">
            <Search className="h-4 w-4" />
            <span className="text-sm">Smart Search</span>
          </div>

          <button className="rounded-2xl border border-white/10 bg-white/5 p-3 text-slate-300 transition hover:bg-white/10 hover:text-white">
            <Bell className="h-4 w-4" />
          </button>

          <button className="rounded-2xl border border-white/10 bg-white/5 p-3 text-slate-300 transition hover:bg-white/10 hover:text-white">
            <UserCircle2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;