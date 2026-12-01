import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  CartesianGrid,
} from "recharts";
import { getStoredData, STORAGE_KEYS } from "../utils/storage";

const COLORS = [
  "#2563eb",
  "#06b6d4",
  "#7c3aed",
  "#f59e0b",
  "#f43f5e",
  "#10b981",
  "#ec4899",
  "#6366f1",
  "#eab308",
  "#0ea5e9",
];

// Alternating up-and-down X-axis labels so long/many names fit cleanly
function StaggeredXAxisTick({ x, y, payload, index, maxChars = 15 }) {
  const isOdd = index % 2 === 1;
  const raw = String(payload?.value ?? "");
  const label = raw.length > maxChars ? `${raw.slice(0, maxChars - 1)}…` : raw;

  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={0}
        dy={isOdd ? 29 : 13}
        textAnchor="middle"
        fill="#64748b"
        fontSize={11}
        fontWeight={500}
      >
        {label}
      </text>
    </g>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [expandedChart, setExpandedChart] = useState(null); // "category" | "city" | "stock" | null
  const [showCityLegend, setShowCityLegend] = useState(false);

  const categories = getStoredData(STORAGE_KEYS.CATEGORIES);
  const products = getStoredData(STORAGE_KEYS.PRODUCTS);
  const customers = getStoredData(STORAGE_KEYS.CUSTOMERS);

  // Close ONLY on Escape key & lock background page scroll while modal is open
  useEffect(() => {
    if (!expandedChart) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setExpandedChart(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [expandedChart]);

  const categoryStats = categories.map((cat) => ({
    name: cat.name,
    count: products.filter((p) => p.category === cat.name).length,
  }));

  const cityMap = customers.reduce((acc, c) => {
    const city = c.city || "Unknown";
    acc[city] = (acc[city] || 0) + 1;
    return acc;
  }, {});
  const cityStats = Object.entries(cityMap).map(([name, value]) => ({
    name,
    value,
  }));

  const stockStats = products.map((p) => ({
    name: p.name,
    stock: Number(p.stock),
  }));

  const cards = [
    {
      label: "Total Products",
      value: products.length,
      sub: "Saved in inventory",
      path: "/admin/product",
      gradient: "from-blue-600 via-blue-500 to-cyan-400",
      shadow: "shadow-blue-500/30",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
    },
    {
      label: "Total Categories",
      value: categories.length,
      sub: "Active departments",
      path: "/admin/category",
      gradient: "from-indigo-600 via-violet-600 to-purple-500",
      shadow: "shadow-purple-500/30",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h10" />
        </svg>
      ),
    },
    {
      label: "Total Customers",
      value: customers.length,
      sub: "Registered profiles",
      path: "/admin/customer",
      gradient: "from-amber-400 via-orange-500 to-rose-500",
      shadow: "shadow-orange-500/25",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-4.13a4 4 0 11-8 0 4 4 0 018 0zm6 2a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  // Reusable chart renderers for normal view & expanded modal view
  const renderCategoryChart = (isExpanded = false) =>
    categoryStats.length === 0 ? (
      <p className="text-sm text-slate-400 py-16 text-center">
        Add categories and products to view this chart.
      </p>
    ) : (
      <ResponsiveContainer width="100%" height={isExpanded ? 390 : 300}>
        <BarChart
          data={categoryStats}
          margin={{ top: 10, right: 16, left: 0, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="name"
            interval={0}
            height={50}
            stroke="#64748b"
            tick={(props) => (
              <StaggeredXAxisTick {...props} maxChars={isExpanded ? 24 : 14} />
            )}
          />
          <YAxis allowDecimals={false} stroke="#64748b" fontSize={12} />
          <Tooltip
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid #dbeafe",
              boxShadow: "0 10px 25px -5px rgba(37, 99, 235, 0.15)",
            }}
          />
          <Bar
            dataKey="count"
            fill="#2563eb"
            radius={[8, 8, 0, 0]}
            maxBarSize={isExpanded ? 75 : 55}
          />
        </BarChart>
      </ResponsiveContainer>
    );

  const renderCityChart = (isExpanded = false) =>
    cityStats.length === 0 ? (
      <p className="text-sm text-slate-400 py-16 text-center">
        Add customers to view city distribution.
      </p>
    ) : (
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-1 w-full min-w-0">
          <ResponsiveContainer width="100%" height={isExpanded ? 380 : 300}>
            <PieChart>
              <Pie
                data={cityStats}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={isExpanded ? 72 : 55}
                outerRadius={isExpanded ? 132 : 95}
                paddingAngle={4}
                label
              >
                {cityStats.map((_, idx) => (
                  <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #dbeafe",
                  boxShadow: "0 10px 25px -5px rgba(37, 99, 235, 0.15)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Right-side City Color Legend (toggleable in card, always visible when expanded) */}
        {(isExpanded || showCityLegend) && (
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full ${
              isExpanded ? "sm:w-64 max-h-[340px]" : "sm:w-44 max-h-[260px]"
            } overflow-y-auto border-t sm:border-t-0 sm:border-l border-blue-100 pt-3 sm:pt-0 sm:pl-4 space-y-2`}
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
              City Breakdown
            </p>
            {cityStats.map((item, idx) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-slate-50/90 border border-slate-100"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                  />
                  <span className="text-xs font-medium text-slate-700 truncate">
                    {item.name}
                  </span>
                </div>
                <span className="text-xs font-bold text-slate-800 shrink-0">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    );

  const renderStockChart = (isExpanded = false) =>
    stockStats.length === 0 ? (
      <p className="text-sm text-slate-400 py-16 text-center">
        Add products to track stock levels.
      </p>
    ) : (
      <ResponsiveContainer width="100%" height={isExpanded ? 390 : 300}>
        <AreaChart
          data={stockStats}
          margin={{ top: 10, right: 20, left: 0, bottom: 20 }}
        >
          <defs>
            <linearGradient
              id={isExpanded ? "stockAreaFillModal" : "stockAreaFill"}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="5%" stopColor="#5C5CFF" stopOpacity={0.45} />
              <stop offset="95%" stopColor="#5C5CFF" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="name"
            interval={0}
            height={50}
            stroke="#64748b"
            tick={(props) => (
              <StaggeredXAxisTick {...props} maxChars={isExpanded ? 20 : 13} />
            )}
          />
          <YAxis allowDecimals={false} stroke="#64748b" fontSize={12} />
          <Tooltip
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid #dbeafe",
              boxShadow: "0 10px 25px -5px rgba(46, 46, 255, 0.15)",
            }}
          />
          <Area
            type="monotone"
            dataKey="stock"
            stroke="#2E2EFF"
            strokeWidth={3}
            fill={`url(#${isExpanded ? "stockAreaFillModal" : "stockAreaFill"})`}
            dot={{
              r: 5,
              fill: "#0000A3",
              stroke: "#ffffff",
              strokeWidth: 2,
            }}
            activeDot={{
              r: 7,
              fill: "#0000A3",
              stroke: "#5C5CFF",
              strokeWidth: 3,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    );

  const modalMeta = {
    category: {
      title: "Products per Category",
      dotColor: "bg-blue-600",
      content: renderCategoryChart(true),
    },
    city: {
      title: "Customers by City",
      dotColor: "bg-purple-600",
      content: renderCityChart(true),
    },
    stock: {
      title: "Product Stock Levels",
      dotColor: "bg-[#2E2EFF]",
      content: renderStockChart(true),
    },
  };

  return (
    <div className="animate-fade-up space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
          Dashboard Overview
        </h2>
        <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-blue-100/80 text-blue-700 border border-blue-200/70">
          Live LocalStorage Data
        </span>
      </div>

      {/* Clickable Gradient KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {cards.map((card) => (
          <div
            key={card.label}
            onClick={() => navigate(card.path)}
            className={`cursor-pointer relative overflow-hidden bg-gradient-to-br ${card.gradient} text-white p-6 rounded-2xl shadow-lg ${card.shadow} hover:-translate-y-1 active:scale-[0.98] transition-all duration-300`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-white/85">{card.label}</p>
                <p className="text-4xl font-extrabold mt-2 tracking-tight">
                  {card.value}
                </p>
                <span className="inline-block mt-3 text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-xs">
                  {card.sub}
                </span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center">
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart Card */}
        <div
          onClick={() => setExpandedChart("category")}
          className="cursor-pointer group bg-white/85 backdrop-blur-xl p-6 rounded-2xl border border-white shadow-lg shadow-blue-900/5 hover:shadow-xl hover:shadow-blue-900/10 hover:-translate-y-0.5 transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              Products per Category
            </h3>
            <span className="text-[11px] font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg opacity-80 group-hover:opacity-100 transition">
              Expand ⤢
            </span>
          </div>
          {renderCategoryChart(false)}
        </div>

        {/* Pie / Donut Chart Card */}
        <div
          onClick={() => setExpandedChart("city")}
          className="cursor-pointer group bg-white/85 backdrop-blur-xl p-6 rounded-2xl border border-white shadow-lg shadow-blue-900/5 hover:shadow-xl hover:shadow-blue-900/10 hover:-translate-y-0.5 transition-all duration-300"
        >
          <div className="flex items-center justify-between gap-2 mb-4">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-600" />
              Customers by City
            </h3>
            <div className="flex items-center gap-2">
              {cityStats.length > 0 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowCityLegend((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 border border-purple-100 hover:bg-purple-100 transition"
                >
                  Cities
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      showCityLegend ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              )}
              <span className="text-[11px] font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg opacity-80 group-hover:opacity-100 transition">
                Expand ⤢
              </span>
            </div>
          </div>
          {renderCityChart(false)}
        </div>

        {/* Area Chart Card */}
        <div
          onClick={() => setExpandedChart("stock")}
          className="cursor-pointer group bg-white/85 backdrop-blur-xl p-6 rounded-2xl border border-white shadow-lg shadow-blue-900/5 hover:shadow-xl hover:shadow-blue-900/10 hover:-translate-y-0.5 transition-all duration-300 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2E2EFF]" />
              Product Stock Levels
            </h3>
            <span className="text-[11px] font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg opacity-80 group-hover:opacity-100 transition">
              Expand ⤢
            </span>
          </div>
          {renderStockChart(false)}
        </div>
      </div>

      {/* Full-Screen Viewport Modal via Portal (closes ONLY via X button or Esc) */}
      {expandedChart &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/55 backdrop-blur-sm p-4 md:p-8">
            <div className="animate-fade-up w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl border border-blue-100 shadow-2xl shadow-blue-950/35 p-6 md:p-8">
              <div className="flex items-center justify-between mb-5 pb-4 border-b border-blue-100">
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2.5">
                  <span
                    className={`w-3 h-3 rounded-full ${modalMeta[expandedChart].dotColor}`}
                  />
                  {modalMeta[expandedChart].title}
                </h3>
                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline text-[11px] font-medium text-slate-400">
                    Press Esc to close
                  </span>
                  <button
                    type="button"
                    onClick={() => setExpandedChart(null)}
                    className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 hover:bg-rose-50 hover:text-rose-600 font-bold flex items-center justify-center transition"
                    aria-label="Close expanded chart"
                  >
                    ✕
                  </button>
                </div>
              </div>
              {modalMeta[expandedChart].content}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}