import { useEffect, useState } from "react";
import API from "../api/api";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState({ category: "", amount: "", date: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchTransactions = () => {
    API.get("/transactions").then((res) => setTransactions(res.data));
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await API.put(`/transactions/${editingId}`, null, { params: form });
      setEditingId(null);
    } else {
      await API.post("/transactions", null, { params: form });
    }
    setForm({ category: "", amount: "", date: "" });
    fetchTransactions();
  };

  const handleEdit = (t) => {
    setForm({ category: t.category, amount: t.amount, date: t.date });
    setEditingId(t.id);
  };

  const handleDelete = async (id) => {
    await API.delete(`/transactions/${id}`);
    fetchTransactions();
  };

  return (
    <div className="bg-white p-6 rounded shadow space-y-6">
      <h2 className="font-bold text-lg">Transactions</h2>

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
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <button
          type="submit"
          className={`px-4 rounded text-white ${
            editingId ? "bg-yellow-600 hover:bg-yellow-700" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Date</th>
            <th className="p-2 border">Category</th>
            <th className="p-2 border">Amount</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id}>
              <td className="p-2 border">{t.date}</td>
              <td className="p-2 border">{t.category}</td>
              <td className="p-2 border">${t.amount}</td>
              <td className="p-2 border space-x-2">
                <button
                  onClick={() => handleEdit(t)}
                  className="bg-yellow-500 px-2 rounded text-white"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="bg-red-600 px-2 rounded text-white"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
