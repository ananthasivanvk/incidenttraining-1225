import { useState } from "react";
import { ArrowLeft, Download, Eye, Edit } from "lucide-react";
import { ViewResultsModal } from "./ViewResultsModal";
import { GradeAssessmentModal } from "./GradeAssessmentModal";

interface ExamResultsProps {
  onBack: () => void;
}

export function ExamResults({ onBack }: ExamResultsProps) {
  const [filters, setFilters] = useState({
    scenario: "all",
    criterion: "all",
    date: "last7days"
  });
  const [showViewModal, setShowViewModal] = useState(false);
  const [showGradeModal, setShowGradeModal] = useState(false);
  const [selectedResult, setSelectedResult] = useState<any>(null);

  const [results, setResults] = useState([
    {
      student: "Alice Smith",
      scenario: "Scenario 01",
      criterion: "C-01",
      score: "90/100",
      date: "Oct 1, 2023",
      needsGrading: false
    },
    {
      student: "Bob Jones",
      scenario: "Scenario 01",
      criterion: "C-01",
      score: "--",
      date: "Oct 1, 2023",
      needsGrading: true
    },
    {
      student: "Charlie Day",
      scenario: "Scenario 05",
      criterion: "C-03",
      score: "45/100",
      date: "Oct 2, 2023",
      needsGrading: false
    },
    {
      student: "Diana Prince",
      scenario: "Scenario 12",
      criterion: "C-02",
      score: "88/100",
      date: "Oct 3, 2023",
      needsGrading: false
    },
    {
      student: "Eve Williams",
      scenario: "Scenario 03",
      criterion: "C-01",
      score: "--",
      date: "Oct 3, 2023",
      needsGrading: true
    },
  ]);

  const handleViewClick = (result: any) => {
    setSelectedResult(result);
    setShowViewModal(true);
  };

  const handleGradeClick = (result: any) => {
    setSelectedResult(result);
    setShowGradeModal(true);
  };

  const handlePublishGrades = (grades: any) => {
    // In a real app, this would update the backend
    // Update the result with the new score
    if (selectedResult) {
      setResults(results.map(r => 
        r.student === selectedResult.student && r.scenario === selectedResult.scenario
          ? { ...r, score: "88/100", needsGrading: false }
          : r
      ));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="px-6 py-4 flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-700 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <h1 className="text-slate-800">Exam Results</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-white rounded-lg shadow border border-slate-200 p-6">
          {/* Filters */}
          <div className="mb-6">
            <h3 className="text-slate-700 mb-4">FILTERS:</h3>
            <div className="flex flex-wrap gap-4 mb-4">
              <div>
                <label className="block text-slate-600 text-sm mb-2">Scenario:</label>
                <select
                  value={filters.scenario}
                  onChange={(e) => setFilters({ ...filters, scenario: e.target.value })}
                  className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All</option>
                  <option value="scen01">Scenario 01</option>
                  <option value="scen05">Scenario 05</option>
                  <option value="scen12">Scenario 12</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-600 text-sm mb-2">Criterion:</label>
                <select
                  value={filters.criterion}
                  onChange={(e) => setFilters({ ...filters, criterion: e.target.value })}
                  className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All</option>
                  <option value="c01">Criterion 01</option>
                  <option value="c02">Criterion 02</option>
                  <option value="c03">Criterion 03</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-600 text-sm mb-2">Date:</label>
                <select
                  value={filters.date}
                  onChange={(e) => setFilters({ ...filters, date: e.target.value })}
                  className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="last7days">Last 7 Days</option>
                  <option value="last30days">Last 30 Days</option>
                  <option value="last90days">Last 90 Days</option>
                  <option value="all">All Time</option>
                </select>
              </div>
            </div>

            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <Download className="w-5 h-5" />
              Export to CSV
            </button>
          </div>

          {/* Results Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 text-slate-700">Student</th>
                  <th className="text-left py-3 px-4 text-slate-700">Scenario</th>
                  <th className="text-left py-3 px-4 text-slate-700">Criterion</th>
                  <th className="text-left py-3 px-4 text-slate-700">Score</th>
                  <th className="text-left py-3 px-4 text-slate-700">Date</th>
                  <th className="text-left py-3 px-4 text-slate-700">Details</th>
                </tr>
              </thead>
              <tbody>
                {results.map((result, index) => (
                  <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-slate-700">{result.student}</td>
                    <td className="py-3 px-4 text-slate-700">{result.scenario}</td>
                    <td className="py-3 px-4 text-slate-700">{result.criterion}</td>
                    <td className="py-3 px-4 text-slate-700">
                      {result.score === "--" ? (
                        <span className="text-amber-600">Pending</span>
                      ) : (
                        <span className={result.score.startsWith("9") || result.score.startsWith("8") ? "text-green-600" : "text-red-600"}>
                          {result.score}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-700">{result.date}</td>
                    <td className="py-3 px-4">
                      {result.needsGrading ? (
                        <button 
                          onClick={() => handleGradeClick(result)}
                          className="flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-700 rounded hover:bg-amber-200 transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                          Grade
                        </button>
                      ) : (
                        <button 
                          onClick={() => handleViewClick(result)}
                          className="flex items-center gap-1 px-3 py-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showViewModal && selectedResult && (
        <ViewResultsModal
          result={selectedResult}
          onClose={() => setShowViewModal(false)}
        />
      )}

      {showGradeModal && selectedResult && (
        <GradeAssessmentModal
          result={selectedResult}
          onClose={() => setShowGradeModal(false)}
          onPublish={handlePublishGrades}
        />
      )}
    </div>
  );
}
