import { useEffect, useState } from "react";
import API from "../api/api";
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from "recharts";

export default function Reports() {
  const [summary, setSummary] = useState({});
  const [filter, setFilter] = useState("ALL");

  const fetchSummary = () => {
    API.get("/dashboard/summary").then((res) => setSummary(res.data));
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  const filteredTransactions = (summary.transactions || []).filter(
    (t) => filter === "ALL" || t.category === filter
  );

  return (
    <div className="bg-white p-6 rounded shadow space-y-6">
      <h2 className="font-bold text-lg">Reports</h2>

      <div className="flex space-x-4">
        <label>Filter by Category:</label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="ALL">All</option>
          {(summary.transactions || []).map((t, i) => (
            <option key={i} value={t.category}>
              {t.category}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <PieChart width={300} height={300}>
          <Pie
            data={filteredTransactions}
            dataKey="amount"
            nameKey="category"
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#8884d8"
            label
          >
            {filteredTransactions.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>

        <BarChart width={400} height={300} data={filteredTransactions}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="amount" fill="#82ca9d" />
        </BarChart>
      </div>
    </div>
  );
}
