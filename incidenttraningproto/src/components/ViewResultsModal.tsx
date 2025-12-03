import { ArrowLeft, Download } from "lucide-react";

interface ViewResultsModalProps {
  result: {
    student: string;
    scenario: string;
    score: string;
    date: string;
  };
  onClose: () => void;
}

export function ViewResultsModal({ result, onClose }: ViewResultsModalProps) {
  const questions = [
    {
      number: 1,
      text: "Immediate Action (MCQ)",
      status: "CORRECT",
      points: "10/10",
      studentAnswer: "Hit Emergency Alarm",
      correctAnswer: "Hit Emergency Alarm",
      type: "mcq"
    },
    {
      number: 2,
      text: "Hazard Identification (Multi-Select)",
      status: "PARTIAL",
      points: "5/10",
      studentAnswer: ["Gas Leak"],
      correctAnswer: ["Gas Leak", "Trip Hazard"],
      type: "multiselect"
    },
    {
      number: 3,
      text: "Evidence Gathering (Descriptive)",
      status: "GRADED",
      points: "10/10",
      studentAnswer: "I took photos of the spill from multiple angles and documented the exact time (2:15 PM). I also noted the location markers and any visible warning signs that were present.",
      facultyFeedback: "Good detail on the photos.",
      type: "descriptive"
    }
  ];

  const handleExportPDF = () => {
    // In a real app, this would generate and download a PDF
    alert("PDF export functionality would be implemented here");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onClose}
              className="flex items-center gap-2 text-slate-700 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Results
            </button>
            <h2 className="text-slate-800">Exam Detail</h2>
          </div>
          <button
            onClick={handleExportPDF}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="w-5 h-5" />
            PDF
          </button>
        </div>

        {/* Student Info */}
        <div className="border-b border-slate-200 p-6">
          <div className="flex flex-wrap gap-x-8 gap-y-2 mb-3">
            <p className="text-slate-700">
              <span className="text-slate-500">Student:</span> <strong>{result.student}</strong>
            </p>
            <p className="text-slate-700">
              <span className="text-slate-500">|</span> <strong>{result.scenario}</strong>
            </p>
            <p className="text-slate-700">
              <span className="text-slate-500">|</span> Date: <strong>{result.date}</strong>
            </p>
          </div>
          <p className="text-slate-700">
            <span className="text-slate-500">Score:</span>{" "}
            <strong className="text-green-600">{result.score} (PASS)</strong>
          </p>
        </div>

        {/* Questions */}
        <div className="p-6 space-y-6">
          {questions.map((question) => (
            <div key={question.number} className="border-b border-slate-200 pb-6 last:border-b-0">
              {/* Question Header */}
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-slate-800">
                  Q{question.number}. {question.text}
                </h3>
                <span
                  className={`px-3 py-1 rounded text-sm ${
                    question.status === "CORRECT"
                      ? "bg-green-100 text-green-700"
                      : question.status === "PARTIAL"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {question.status} ({question.points})
                </span>
              </div>

              {/* MCQ Answer */}
              {question.type === "mcq" && (
                <div className="pl-4">
                  <p className="text-slate-700">
                    <span className="text-slate-500">Student Answer:</span> (•) {question.studentAnswer}
                  </p>
                </div>
              )}

              {/* Multi-Select Answer */}
              {question.type === "multiselect" && (
                <div className="pl-4 space-y-2">
                  <div>
                    <p className="text-slate-500 mb-1">Student Answer:</p>
                    <div className="flex flex-wrap gap-4 text-slate-700">
                      {question.correctAnswer.map((answer) => (
                        <label key={answer} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={question.studentAnswer.includes(answer)}
                            disabled
                            className="w-4 h-4"
                          />
                          {answer}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-slate-500 mb-1">Correct Answer:</p>
                    <div className="flex flex-wrap gap-4 text-slate-700">
                      {question.correctAnswer.map((answer) => (
                        <label key={answer} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={true}
                            disabled
                            className="w-4 h-4"
                          />
                          {answer}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Descriptive Answer */}
              {question.type === "descriptive" && (
                <div className="pl-4 space-y-3">
                  <div>
                    <p className="text-slate-500 mb-2">Student Answer:</p>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                      <p className="text-slate-700 italic">"{question.studentAnswer}"</p>
                    </div>
                  </div>
                  {question.facultyFeedback && (
                    <div>
                      <p className="text-slate-500 mb-2">Faculty Feedback:</p>
                      <p className="text-slate-700">"{question.facultyFeedback}"</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 p-6 flex justify-center">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
          >
            Close View
          </button>
        </div>
      </div>
    </div>
  );
}
