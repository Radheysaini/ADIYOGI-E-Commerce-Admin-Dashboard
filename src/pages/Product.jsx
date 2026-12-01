import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { getStoredData, saveStoredData, STORAGE_KEYS } from "../utils/storage";
import { confirmUpdate, confirmDelete } from "../utils/alerts";
import Pagination from "../components/Pagination";

const initialForm = { name: "", price: "", stock: "", category: "" };
const ITEMS_PER_PAGE = 5;

export default function Product() {
  const [products, setProducts] = useState(() =>
    getStoredData(STORAGE_KEYS.PRODUCTS)
  );
  const categories = getStoredData(STORAGE_KEYS.CATEGORIES);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    saveStoredData(STORAGE_KEYS.PRODUCTS, products);
  }, [products]);

  // Agar last page ka aakhiri item delete ho jaye, toh pichhle page par aa jao
  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(products.length / ITEMS_PER_PAGE));
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [products.length, currentPage]);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = products.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price || !form.stock || !form.category) {
      toast.warning("All fields are required!");
      return;
    }

    const record = {
      name: form.name.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
      category: form.category,
    };

    if (editId) {
      const ok = await confirmUpdate(record.name);
      if (!ok) return;

      setProducts(
        products.map((item) =>
          item.id === editId ? { ...item, ...record } : item
        )
      );
      setEditId(null);
      toast.info("Product updated!");
    } else {
      setProducts([...products, { id: Date.now(), ...record }]);
      toast.success("Product added!");
    }

    setForm(initialForm);
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setForm({
      name: item.name,
      price: item.price,
      stock: item.stock,
      category: item.category,
    });
    toast.info(`Editing "${item.name}"`, { autoClose: 1500 });
  };

  const handleDelete = async (item) => {
    const ok = await confirmDelete(item.name);
    if (!ok) return;

    setProducts(products.filter((p) => p.id !== item.id));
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
          Manage Products
        </h2>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-700">
          {products.length} Total
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white/85 backdrop-blur-xl p-6 rounded-2xl border border-white shadow-lg shadow-blue-900/5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
      >
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
            Product Name *
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Wireless Mouse"
            className="w-full px-3.5 py-2.5 bg-white border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
            Price (₹) *
          </label>
          <input
            type="number"
            name="price"
            min="0"
            value={form.price}
            onChange={handleChange}
            placeholder="999"
            className="w-full px-3.5 py-2.5 bg-white border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
            Stock *
          </label>
          <input
            type="number"
            name="stock"
            min="0"
            value={form.stock}
            onChange={handleChange}
            placeholder="25"
            className="w-full px-3.5 py-2.5 bg-white border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
            Category *
          </label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 bg-white border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            required
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-xl shadow-md shadow-blue-500/25 hover:from-blue-700 hover:to-cyan-600 active:scale-95 transition-all"
          >
            {editId ? "Update" : "Add Product"}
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
                <th className="px-6 py-3.5 font-semibold">Category</th>
                <th className="px-6 py-3.5 font-semibold">Price</th>
                <th className="px-6 py-3.5 font-semibold">Stock</th>
                <th className="px-6 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-50 text-sm">
              {products.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-slate-400">
                    No data found
                  </td>
                </tr>
              ) : (
                paginatedProducts.map((prod) => (
                  <tr key={prod.id} className="hover:bg-blue-50/50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {prod.name}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-100">
                        {prod.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-blue-700">
                      ₹{prod.price}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                          prod.stock <= 5
                            ? "bg-rose-50 text-rose-600 border border-rose-100"
                            : prod.stock <= 15
                            ? "bg-amber-50 text-amber-700 border border-amber-100"
                            : "bg-cyan-50 text-cyan-700 border border-cyan-100"
                        }`}
                      >
                        {prod.stock} units
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => handleEdit(prod)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(prod)}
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
          totalItems={products.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}