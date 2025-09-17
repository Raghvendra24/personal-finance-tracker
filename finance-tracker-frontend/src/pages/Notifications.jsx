import { useEffect, useState } from "react";
import API from "../api/api";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [form, setForm] = useState({ type: "", message: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchNotifications = () => {
    API.get("/notifications").then((res) => setNotifications(res.data));
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await API.put(`/notifications/${editingId}`, null, { params: form });
      setEditingId(null);
    } else {
      await API.post("/notifications", null, { params: form });
    }
    setForm({ type: "", message: "" });
    fetchNotifications();
  };

  const handleEdit = (n) => {
    setForm({ type: n.type, message: n.message });
    setEditingId(n.id);
  };

  const handleDelete = async (id) => {
    await API.delete(`/notifications/${id}`);
    fetchNotifications();
  };

  return (
    <div className="bg-white p-6 rounded shadow space-y-6">
      <h2 className="font-bold text-lg">Notifications</h2>

      <form onSubmit={handleSubmit} className="flex space-x-2">
        <input
          type="text"
          name="type"
          placeholder="Type"
          value={form.type}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          name="message"
          placeholder="Message"
          value={form.message}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <button
          type="submit"
          className={`px-4 rounded text-white ${
            editingId ? "bg-yellow-600 hover:bg-yellow-700" : "bg-purple-600 hover:bg-purple-700"
          }`}
        >
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      <ul className="space-y-2">
        {notifications.map((n) => (
          <li key={n.id} className="p-2 border rounded flex justify-between">
            <span>
              <strong>{n.type}:</strong> {n.message}
            </span>
            <div className="space-x-2">
              <button
                onClick={() => handleEdit(n)}
                className="bg-yellow-500 px-2 rounded text-white"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(n.id)}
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
