import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const links = [
    { path: "/dashboard", label: "Home" },
    { path: "/transactions", label: "Transactions" },
    { path: "/budgets", label: "Budgets" },
    { path: "/reports", label: "Reports" },
    { path: "/notifications", label: "Notifications" },
  ];

  return (
    <div className="w-60 h-screen bg-blue-900 text-white flex flex-col p-4">
      <h2 className="text-2xl font-bold mb-6">Finance Tracker</h2>
      <nav className="flex flex-col space-y-3">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `p-2 rounded ${isActive ? "bg-blue-700" : "hover:bg-blue-800"}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
