import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { getStoredData, saveStoredData, STORAGE_KEYS } from "../utils/storage";
import { confirmUpdate, confirmDelete } from "../utils/alerts";
import Pagination from "../components/Pagination";

const initialForm = { name: "", email: "", phone: "", city: "" };
const ITEMS_PER_PAGE = 5;

export default function Customer() {
  const [customers, setCustomers] = useState(() =>
    getStoredData(STORAGE_KEYS.CUSTOMERS)
  );
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    saveStoredData(STORAGE_KEYS.CUSTOMERS, customers);
  }, [customers]);

  useEffect(() => {
    const totalPages = Math.max(
      1,
      Math.ceil(customers.length / ITEMS_PER_PAGE)
    );
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [customers.length, currentPage]);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedCustomers = customers.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.city.trim()
    ) {
      toast.warning("All fields are required!");
      return;
    }

    const record = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
    };

    if (editId) {
      const ok = await confirmUpdate(record.name);
      if (!ok) return;

      setCustomers(
        customers.map((item) =>
          item.id === editId ? { ...item, ...record } : item
        )
      );
      setEditId(null);
      toast.info("Customer updated!");
    } else {
      setCustomers([...customers, { id: Date.now(), ...record }]);
      toast.success("Customer added!");
    }

    setForm(initialForm);
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setForm({
      name: item.name,
      email: item.email,
      phone: item.phone,
      city: item.city,
    });
    toast.info(`Editing "${item.name}"`, { autoClose: 1500 });
  };

  const handleDelete = async (item) => {
    const ok = await confirmDelete(item.name);
    if (!ok) return;

    setCustomers(customers.filter((c) => c.id !== item.id));
    if (editId === item.id) {
      setEditId(null);
      setForm(initialForm);
    }
    toast.error(`"${item.name}" deleted!`);
  };

  return (
    <div className="animate-fade-up space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
          Manage Customers
        </h2>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-800">
          {customers.length} Total
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white/85 backdrop-blur-xl p-6 rounded-2xl border border-white shadow-lg shadow-blue-900/5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
      >
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Aarav Sharma"
            className="w-full px-3.5 py-2.5 bg-white border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
            Email *
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="aarav@example.com"
            className="w-full px-3.5 py-2.5 bg-white border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
            Phone *
          </label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="9876543210"
            className="w-full px-3.5 py-2.5 bg-white border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
            City *
          </label>
          <input
            type="text"
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="Jaipur"
            className="w-full px-3.5 py-2.5 bg-white border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            required
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-xl shadow-md shadow-blue-500/25 hover:from-blue-700 hover:to-cyan-600 active:scale-95 transition-all"
          >
            {editId ? "Update" : "Add Customer"}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setForm(initialForm);
              }}
              className="px-3 py-2.5 bg-slate-100 text-slate-600 font-medium rounded-xl hover:bg-slate-200 transition"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="bg-white/85 backdrop-blur-xl rounded-2xl border border-white shadow-lg shadow-blue-900/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-blue-50/80 border-b border-blue-100 text-xs uppercase tracking-wider text-blue-700">
              <tr>
                <th className="px-6 py-3.5 font-semibold">Name</th>
                <th className="px-6 py-3.5 font-semibold">Email</th>
                <th className="px-6 py-3.5 font-semibold">Phone</th>
                <th className="px-6 py-3.5 font-semibold">City</th>
                <th className="px-6 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-50 text-sm">
              {customers.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-slate-400">
                    No data found
                  </td>
                </tr>
              ) : (
                paginatedCustomers.map((cust) => (
                  <tr key={cust.id} className="hover:bg-blue-50/50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {cust.name}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{cust.email}</td>
                    <td className="px-6 py-4 text-slate-600">{cust.phone}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100">
                        {cust.city}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => handleEdit(cust)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(cust)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <Pagination
          currentPage={currentPage}
          totalItems={customers.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}