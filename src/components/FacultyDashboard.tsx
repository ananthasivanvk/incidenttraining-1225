import {
  ShieldCheck,
  ChevronDown,
  Users,
  FileText,
  LayoutDashboard,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";

interface FacultyDashboardProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function FacultyDashboard({
  onNavigate,
  onLogout,
}: FacultyDashboardProps) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [activeMenu, setActiveMenu] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}

      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-slate-50 border-b">
        <h1 className="text-xl font-bold">
          FACULTY ADMIN DASHBOARD
        </h1>
        <button
          onClick={onLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          Logout
        </button>
      </div>

      {/* Main Content with Sidebar */}
      <div className="flex">
        {/* Sidebar Menu */}
        <div className="w-64 bg-white border-r border-slate-200 min-h-[calc(100vh-73px)]">
          <div className="p-4">
            <h3 className="text-slate-500 text-sm uppercase mb-3 px-3">
              MENU
            </h3>
            <nav className="space-y-1">
              <button
                onClick={() => setActiveMenu("dashboard")}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  activeMenu === "dashboard"
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <LayoutDashboard className="w-5 h-5" />
                <span>Dashboard</span>
              </button>

              <button
                onClick={() => onNavigate("userManagement")}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  activeMenu === "users"
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Users className="w-5 h-5" />
                <span>Users</span>
              </button>

              <button
                onClick={() => onNavigate("examResults")}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  activeMenu === "results"
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <FileText className="w-5 h-5" />
                <span>Exam Results</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-8">
          <h2 className="text-slate-800 mb-8">OVERVIEW</h2>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow border border-slate-200 p-6">
              <div className="text-slate-600 mb-2">
                Total Students
              </div>
              <div className="text-slate-800">142</div>
            </div>

            <div className="bg-white rounded-lg shadow border border-slate-200 p-6">
              <div className="text-slate-600 mb-2">
                Total Exam Attempts
              </div>
              <div className="text-slate-800">350</div>
            </div>

            <div className="bg-white rounded-lg shadow border border-slate-200 p-6">
              <div className="text-slate-600 mb-2">
                Avg. Pass Rate
              </div>
              <div className="text-slate-800">88%</div>
            </div>
          </div>

          {/* Pending Actions */}
          <div className="bg-white rounded-lg shadow border border-slate-200 p-6 mb-8">
            <h3 className="text-slate-800 mb-4">
              PENDING ACTIONS
            </h3>
            <div className="border-t border-slate-200 pt-4">
              <div className="flex items-center justify-between p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                  <span className="text-slate-700">
                    5 Descriptive answers need grading
                  </span>
                </div>
                <button
                  onClick={() => onNavigate("examResults")}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Review Now
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-white rounded-lg shadow border border-slate-200 p-6">
            <h3 className="text-slate-800 mb-4">QUICK LINKS</h3>
            <div className="flex gap-4">
              <button
                onClick={() => onNavigate("userManagement")}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                + Add New Student
              </button>
              <button className="px-6 py-3 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors">
                Export Reports
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}