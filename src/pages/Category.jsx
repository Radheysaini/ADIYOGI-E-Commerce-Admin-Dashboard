import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { getStoredData, saveStoredData, STORAGE_KEYS } from "../utils/storage";
import { confirmUpdate, confirmDelete } from "../utils/alerts";
import Pagination from "../components/Pagination";

const ITEMS_PER_PAGE = 5;

export default function Category() {
  const [categories, setCategories] = useState(() =>
    getStoredData(STORAGE_KEYS.CATEGORIES)
  );
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    saveStoredData(STORAGE_KEYS.CATEGORIES, categories);
  }, [categories]);

  useEffect(() => {
    const totalPages = Math.max(
      1,
      Math.ceil(categories.length / ITEMS_PER_PAGE)
    );
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [categories.length, currentPage]);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedCategories = categories.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.warning("Category name is required!");
      return;
    }

    if (editId) {
      const ok = await confirmUpdate(name.trim());
      if (!ok) return;

      setCategories(
        categories.map((item) =>
          item.id === editId
            ? { ...item, name: name.trim(), description: description.trim() }
            : item
        )
      );
      setEditId(null);
      toast.info("Category updated!");
    } else {
      setCategories([
        ...categories,
        { id: Date.now(), name: name.trim(), description: description.trim() },
      ]);
      toast.success("Category added!");
    }

    setName("");
    setDescription("");
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setName(item.name);
    setDescription(item.description);
    toast.info(`Editing "${item.name}"`, { autoClose: 1500 });
  };

  const handleDelete = async (item) => {
    const ok = await confirmDelete(item.name);
    if (!ok) return;

    setCategories(categories.filter((c) => c.id !== item.id));
    if (editId === item.id) {
      setEditId(null);
      setName("");
      setDescription("");
    }
    toast.error(`"${item.name}" deleted!`);
  };

  return (
    <div className="animate-fade-up space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
          Manage Categories
        </h2>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 text-purple-700">
          {categories.length} Total
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white/85 backdrop-blur-xl p-6 rounded-2xl border border-white shadow-lg shadow-blue-900/5 grid grid-cols-1 md:grid-cols-3 gap-4 items-end"
      >
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
            Category Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Electronics"
            className="w-full px-3.5 py-2.5 bg-white border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
            Description
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description"
            className="w-full px-3.5 py-2.5 bg-white border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-xl shadow-md shadow-blue-500/25 hover:from-blue-700 hover:to-cyan-600 active:scale-95 transition-all"
          >
            {editId ? "Update" : "Add Category"}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setName("");
                setDescription("");
              }}
              className="px-4 py-2.5 bg-slate-100 text-slate-600 font-medium rounded-xl hover:bg-slate-200 transition"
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
                <th className="px-6 py-3.5 font-semibold">Description</th>
                <th className="px-6 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-50 text-sm">
              {categories.length === 0 ? (
                <tr>
                  <td colSpan="3" className="px-6 py-10 text-center text-slate-400">
                    No data found
                  </td>
                </tr>
              ) : (
                paginatedCategories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-blue-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-100">
                        {cat.name}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {cat.description || "—"}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => handleEdit(cat)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(cat)}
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
          totalItems={categories.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}