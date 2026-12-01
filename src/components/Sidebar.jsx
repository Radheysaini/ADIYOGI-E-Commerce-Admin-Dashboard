import { NavLink } from "react-router-dom";

const navItems = [
  {
    label: "Dashboard",
    path: "/admin",
    end: true,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
      </svg>
    ),
  },
  {
    label: "Categories",
    path: "/admin/category",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h10" />
      </svg>
    ),
  },
  {
    label: "Products",
    path: "/admin/product",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    label: "Customers",
    path: "/admin/customer",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-4.13a4 4 0 11-8 0 4 4 0 018 0zm6 2a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <aside
      className={`fixed inset-y-3 left-3 z-30 w-64 bg-white/85 backdrop-blur-xl border border-white rounded-2xl shadow-xl shadow-blue-900/10 flex flex-col transform transition-transform duration-300 md:static md:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-[120%]"
      }`}
    >
      {/* Brand */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-blue-100/80">
        <div className="flex items-center gap-2.5">
          {/* <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center text-white font-bold shadow-md shadow-blue-500/30">
            A
          </div> */}
          <img
            src="/logo.png"
            alt="ADIYOGI Logo"
            className="w-10 h-10 rounded-xl object-contain bg-white p-1 shadow-md shadow-blue-500/20 border border-blue-100"
            />
          <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-transparent">
            ADIYOGI ELECTRONICS
          </span>
        </div>
        <button
          onClick={onClose}
          className="md:hidden text-slate-400 hover:text-blue-600 transition"
        >
          ✕
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-1.5 flex-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/30"
                  : "text-slate-600 hover:bg-blue-50/90 hover:text-blue-700"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className="flex items-center gap-3">
                  {item.icon}
                  {item.label}
                </span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-white shadow-xs" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Badge */}
      <div className="p-4 border-t border-blue-100/80">
        <div className="px-3.5 py-2.5 rounded-xl bg-blue-50/80 border border-blue-100 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-purple-500 text-white text-xs font-bold flex items-center justify-center">
            AD
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-slate-800 truncate">Admin</p>
            <p className="text-[11px] text-blue-600 font-medium">Store Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );
}