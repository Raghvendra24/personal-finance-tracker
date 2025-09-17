import { useEffect, useState } from "react";
import API from "../api/api";
import Card from "../components/Card";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

export default function Home() {
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });
  const [transactions, setTransactions] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    API.get("/dashboard/summary").then((res) => setSummary(res.data));
    API.get("/transactions").then((res) => setTransactions(res.data));
    API.get("/notifications").then((res) => setNotifications(res.data));
  }, []);

  const COLORS = ["#34D399", "#F87171", "#60A5FA", "#A78BFA"];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Dashboard</h2>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-6">
        <Card title="Income" color="green">
          <p className="text-2xl font-bold text-green-700">${summary.totalIncome}</p>
        </Card>
        <Card title="Expenses" color="red">
          <p className="text-2xl font-bold text-red-700">${summary.totalExpense}</p>
        </Card>
        <Card title="Balance" color="blue">
          <p className="text-2xl font-bold text-blue-700">${summary.balance}</p>
        </Card>
      </div>

      {/* Notifications + Quick Chart */}
      <div className="grid grid-cols-2 gap-6">
        <Card title="Recent Notifications" color="white">
          <ul className="space-y-2 max-h-60 overflow-y-auto">
            {notifications.slice(0, 5).map((n) => (
              <li
                key={n.id}
                className="p-3 rounded bg-gray-50 border flex justify-between"
              >
                <span>
                  <strong>{n.type}:</strong> {n.message}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Spending Breakdown">
          <PieChart width={300} height={250}>
            <Pie
              data={transactions}
              dataKey="amount"
              nameKey="category"
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="#8884d8"
              label
            >
              {transactions.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </Card>
      </div>
    </div>
  );
}
