import {
  BookOpen,
  FileCheck,
  Eye,
  Lock,
} from "lucide-react";
import { useState } from "react";

interface StudentDashboardProps {
  userName: string;
  onStartMode: (mode: "practice" | "exam") => void;
  onLogout: () => void;
  recentResults?: Array<{
    date: string;
    scenario: string;
    mode: string;
    outcome: string;
    outcomeType: "pending" | "competent" | "not_yet" | "practice";
  }>;
}

export function StudentDashboard({
  userName,
  onStartMode,
  onLogout,
  recentResults,
}: StudentDashboardProps) {
  // Default results if none provided
  const results = recentResults || [
    {
      date: "Oct 25",
      scenario: "Scen 12 - Chem Spill",
      mode: "(Exam Mode)",
      outcome: "PENDING GRADING",
      outcomeType: "pending" as const,
    },
    {
      date: "Oct 24",
      scenario: "Scen 08 - Risk Assess",
      mode: "(Exam Mode)",
      outcome: "COMPETENT (Pass)",
      outcomeType: "competent" as const,
    },
    {
      date: "Oct 20",
      scenario: "Scen 05 - Site Security",
      mode: "(Exam Mode)",
      outcome: "NOT YET COMPETENT",
      outcomeType: "not_yet" as const,
    },
    {
      date: "Oct 18",
      scenario: "Scen 02 - Interviewing",
      mode: "(Practice Mode)",
      outcome: "Practice Complete",
      outcomeType: "practice" as const,
    },
  ];

  const getOutcomeStyle = (type: string) => {
    switch (type) {
      case "pending":
        return "bg-amber-100 text-amber-700";
      case "competent":
        return "bg-green-100 text-green-700";
      case "not_yet":
        return "bg-red-100 text-red-700";
      case "practice":
        return "bg-slate-100 text-slate-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-slate-50 border-b">
        <h1 className="text-xl font-bold">
          Incident Investigation Training
        </h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-700">
            Welcome, {userName}
          </span>
          <button
            onClick={onLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Mode Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Practice Mode Card */}
          <div className="bg-white rounded-lg shadow-lg border border-slate-200 p-8">
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="w-8 h-8 text-green-600" />
              <h2 className="text-slate-800">PRACTICE MODE</h2>
            </div>

            <ul className="space-y-3 mb-8 text-slate-600">
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">•</span>
                <span>30 Scenarios</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">•</span>
                <span>Instant Feedback</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">•</span>
                <span>Unlimited Attempts</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-1">•</span>
                <span>Practice at your own pace</span>
              </li>
            </ul>

            <button
              onClick={() => onStartMode("practice")}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg transition-colors"
            >
              START PRACTICE
            </button>
          </div>

          {/* Exam Mode Card */}
          <div className="bg-white rounded-lg shadow-lg border border-slate-200 p-8">
            <div className="flex items-center gap-3 mb-6">
              <FileCheck className="w-8 h-8 text-blue-600" />
              <h2 className="text-slate-800">EXAM MODE</h2>
            </div>

            <ul className="space-y-3 mb-8 text-slate-600">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>30 Scenarios</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Timed</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>No Feedback</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Grading Recorded</span>
              </li>
            </ul>

            <button
              onClick={() => onStartMode("exam")}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg transition-colors"
            >
              START EXAM
            </button>
          </div>
        </div>

        {/* Recent Activity & Results (temporarily hidden) */}
        {false && (
          <div className="bg-white rounded-lg shadow-lg border border-slate-200 p-8">
            <h2 className="text-slate-800 mb-6">
              Recent Activity & Results:
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-slate-300">
                    <th className="text-left py-3 px-4 text-slate-700">Date</th>
                    <th className="text-left py-3 px-4 text-slate-700">Scenario & Criterion</th>
                    <th className="text-left py-3 px-4 text-slate-700">Outcome</th>
                    <th className="text-left py-3 px-4 text-slate-700">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((result, index) => (
                    <tr key={index} className="border-b border-slate-200">
                      <td className="py-4 px-4 text-slate-700 align-top">{result.date}</td>
                      <td className="py-4 px-4 text-slate-700">
                        <div>
                          <div>{result.scenario}</div>
                          <div className="text-slate-500 text-sm">{result.mode}</div>
                        </div>
                      </td>
                      <td className="py-4 px-4 align-top">
                        <span className={`inline-block px-3 py-1 rounded text-sm ${getOutcomeStyle(result.outcomeType)}`}>
                          {result.outcome}
                        </span>
                      </td>
                      <td className="py-4 px-4 align-top">
                        {result.outcomeType === "pending" ? (
                          <div className="flex items-center gap-2 text-slate-400">
                            <Lock className="w-4 h-4" />
                            <span className="text-sm">[ -- ]</span>
                          </div>
                        ) : result.outcomeType === "practice" ? (
                          <button className="flex items-center gap-1 px-3 py-1 text-blue-600 hover:bg-blue-50 rounded transition-colors text-sm">
                            <Eye className="w-4 h-4" />
                            [View] Results
                          </button>
                        ) : (
                          <button className="flex items-center gap-1 px-3 py-1 text-blue-600 hover:bg-blue-50 rounded transition-colors text-sm">
                            <Eye className="w-4 h-4" />
                            [View] Feedback
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
