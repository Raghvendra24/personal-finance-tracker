import { useEffect, useState } from "react";
import API from "../api/api";

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [form, setForm] = useState({ category: "", limitAmount: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchBudgets = () => {
    API.get("/budgets").then((res) => setBudgets(res.data));
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await API.put(`/budgets/${editingId}`, null, { params: form });
      setEditingId(null);
    } else {
      await API.post("/budgets", null, { params: form });
    }
    setForm({ category: "", limitAmount: "" });
    fetchBudgets();
  };

  const handleEdit = (b) => {
    setForm({ category: b.category, limitAmount: b.limitAmount });
    setEditingId(b.id);
  };

  const handleDelete = async (id) => {
    await API.delete(`/budgets/${id}`);
    fetchBudgets();
  };

  return (
    <div className="bg-white p-6 rounded shadow space-y-6">
      <h2 className="font-bold text-lg">Budgets</h2>

      <form onSubmit={handleSubmit} className="flex space-x-2">
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="number"
          name="limitAmount"
          placeholder="Limit"
          value={form.limitAmount}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <button
          type="submit"
          className={`px-4 rounded text-white ${
            editingId ? "bg-yellow-600 hover:bg-yellow-700" : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {editingId ? "Update" : "Set"}
        </button>
      </form>

      <ul className="space-y-2">
        {budgets.map((b) => (
          <li key={b.id} className="p-2 border rounded flex justify-between">
            {b.category}: ${b.limitAmount}
            <div className="space-x-2">
              <button
                onClick={() => handleEdit(b)}
                className="bg-yellow-500 px-2 rounded text-white"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(b.id)}
                className="bg-red-600 px-2 rounded text-white"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
