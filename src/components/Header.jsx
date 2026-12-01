import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { STORAGE_KEYS } from "../utils/storage";
import { confirmLogout } from "../utils/alerts";

export default function Header({ onMenuClick }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const ok = await confirmLogout();
    if (!ok) return;

    localStorage.removeItem(STORAGE_KEYS.AUTH);
    toast.info("Logged out successfully!");
    navigate("/login", { replace: true });
  };

  return (
    <header className="bg-white/80 backdrop-blur-xl border border-white rounded-2xl shadow-lg shadow-blue-900/5 px-5 py-3.5 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-xl text-blue-700 bg-blue-50 hover:bg-blue-100 transition"
        >
          ☰
        </button>
        <div>
          <h1 className="text-lg font-bold text-slate-800 tracking-tight">
            ADIYOGI - admin panel
          </h1>
          <p className="text-xs text-slate-400 hidden sm:block">
            Live overview & inventory control
          </p>
        </div>
      </div>

      <button
        onClick={handleLogout}
        className="px-4 py-2 text-sm font-semibold text-rose-600 bg-rose-50 border border-rose-100 rounded-xl hover:bg-rose-600 hover:text-white active:scale-95 transition-all duration-200"
      >
        Logout
      </button>
    </header>
  );
}