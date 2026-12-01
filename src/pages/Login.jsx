import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { STORAGE_KEYS } from "../utils/storage";

export default function Login() {
  const [email, setEmail] = useState("admin@shop.com");
  const [password, setPassword] = useState("admin123");
  const [showPassword, setShowPassword] = useState(false); // Show/Hide state
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      toast.warning("Please enter both email and password.");
      return;
    }

    localStorage.setItem(STORAGE_KEYS.AUTH, "true");
    toast.success("Welcome back, Admin!");
    navigate("/admin", { replace: true });
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-blue-50 via-sky-50 to-indigo-100 px-4">
      {/* Subtle decorative glow */}
      <div className="w-80 h-80 rounded-full bg-cyan-300/30 blur-3xl absolute -top-20 -left-20 pointer-events-none" />
      <div className="w-80 h-80 rounded-full bg-purple-300/25 blur-3xl absolute -bottom-20 -right-20 pointer-events-none" />

      <div className="animate-fade-up relative w-full max-w-md bg-white/85 backdrop-blur-xl rounded-3xl shadow-2xl shadow-blue-900/10 border border-white p-8">
        <div className="flex items-center gap-3 mb-6">
          {/* <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/30">
            S
          </div> */}
          <img
            src="/logo.png"
            alt="ADIYOGI Logo"
            className="w-10 h-10 rounded-xl object-contain bg-white p-1 shadow-md shadow-blue-500/20 border border-blue-100"
          />
          <div>
            <h2 className="text-2xl font-bold text-slate-800">ADIYOGI ELECTRONICS</h2>
            <p className="text-xs text-slate-500">
              Sign in to manage your e-commerce store
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 text-sm text-rose-700 bg-rose-50 border border-rose-100 rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 bg-white/90 border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-4 pr-11 py-2.5 bg-white/90 border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-blue-600 transition-colors cursor-pointer"
              >
                {showPassword ? (
                  /* Eye Off Icon */
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.8}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                    />
                  </svg>
                ) : (
                  /* Eye Icon */
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.8}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 mt-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:from-blue-700 hover:to-cyan-600 active:scale-[0.98] transition-all duration-200"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}