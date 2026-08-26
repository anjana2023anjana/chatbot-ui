import {
  Bot,
  Database,
  Settings,
  Wrench,
  Activity,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Bot, label: "AI Chat" },
  { icon: Database, label: "Machine Data" },
  { icon: Wrench, label: "Maintenance" },
  { icon: Activity, label: "Breakdown" },
  { icon: Settings, label: "Settings" },
];

function Sidebar() {
  return (
    <aside className="hidden w-72 shrink-0 flex-col justify-between border-r border-white/10 bg-slate-950/80 backdrop-blur-xl lg:flex">
      <div className="p-6">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-950/40">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>

          <div>
            <h1 className="text-lg font-bold text-white">ERP Machines</h1>
            <p className="text-sm text-slate-400">Maintenance AI</p>
          </div>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${
                  item.active
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-950/40"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-6">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-blue-400">
            Project
          </p>
          <h3 className="mt-2 text-sm font-semibold text-white">
            ERP Machines Maintenance AI
          </h3>
          <p className="mt-2 text-xs leading-5 text-slate-400">
            Smart assistant for machine details, maintenance records, service history,
            and ERP-based answers.
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;