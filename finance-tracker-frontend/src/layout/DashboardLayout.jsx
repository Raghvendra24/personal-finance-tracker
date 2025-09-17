import { Outlet, Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Bell, Home, Wallet, PieChart, List, LogOut, DollarSign } from "lucide-react";

export default function DashboardLayout() {
  const { logout, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-indigo-900 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-indigo-700">
          Finance Tracker
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link to="/dashboard/home" className="flex items-center p-2 rounded hover:bg-indigo-700">
            <Home className="mr-2" /> Home
          </Link>
          <Link to="/dashboard/transactions" className="flex items-center p-2 rounded hover:bg-indigo-700">
            <List className="mr-2" /> Transactions
          </Link>
          <Link to="/dashboard/budgets" className="flex items-center p-2 rounded hover:bg-indigo-700">
            <Wallet className="mr-2" /> Budgets
          </Link>
          <Link to="/dashboard/reports" className="flex items-center p-2 rounded hover:bg-indigo-700">
            <PieChart className="mr-2" /> Reports
          </Link>
          <Link to="/dashboard/notifications" className="flex items-center p-2 rounded hover:bg-indigo-700">
            <Bell className="mr-2" /> Notifications
          </Link>
        </nav>
        <button
          onClick={handleLogout}
          className="flex items-center p-4 bg-indigo-800 hover:bg-indigo-700"
        >
          <LogOut className="mr-2" /> Logout
        </button>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Top navbar */}
        <header className="flex items-center justify-between bg-white shadow px-6 py-4">
          <input
            type="text"
            placeholder="Search..."
            className="border rounded p-2 w-1/3"
          />
          <div className="flex items-center space-x-4">
            <Bell className="text-gray-600" />
            <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center">
              {user?.email?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Page outlet */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}