import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-sky-50 to-indigo-100 px-4">
      <div className="animate-fade-up bg-white/85 backdrop-blur-xl border border-white rounded-3xl shadow-xl shadow-blue-900/10 p-10 text-center max-w-md w-full">
        <h1 className="text-7xl font-extrabold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
          404
        </h1>
        <p className="text-slate-500 mt-2 mb-6">
          The page you are looking for does not exist.
        </p>
        <Link
          to="/admin"
          className="inline-block px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-semibold shadow-md shadow-blue-500/25 hover:from-blue-700 hover:to-cyan-600 transition"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}