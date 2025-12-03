import { ArrowLeft } from "lucide-react";
import { useState } from "react";

interface GradeAssessmentModalProps {
  result: {
    student: string;
    scenario: string;
    date: string;
  };
  onClose: () => void;
  onPublish: (grades: any) => void;
}

export function GradeAssessmentModal({ result, onClose, onPublish }: GradeAssessmentModalProps) {
  const [filterMode, setFilterMode] = useState<"ungraded" | "all">("ungraded");
  const [questionEvaluations, setQuestionEvaluations] = useState({
    q4: { competency: "not_yet", feedback: "" },
    q5: { competency: "", feedback: "" }
  });
  const [finalDecision, setFinalDecision] = useState<"competent" | "not_yet">("not_yet");

  const questions = [
    {
      id: "q4",
      number: 4,
      text: "Describe your rationale for interviewing the lab assistant first.",
      studentAnswer: "I chose the lab assistant because they were closest to the spill and likely caused it.",
      modelAnswer: "Correct rationale: Proximity to incident, potential witness of origin, and safety status check.",
      isGraded: false
    },
    {
      id: "q5",
      number: 5,
      text: "Analysis of Root Cause: What systemic factors contributed to this incident?",
      studentAnswer: "The main cause was lack of proper training and inadequate safety protocols. The storage area was not properly labeled and there were no clear procedures for handling chemical spills.",
      modelAnswer: "Expected elements: Training gaps, procedural weaknesses, environmental factors, communication breakdowns, and supervision issues.",
      isGraded: false
    }
  ];

  const filteredQuestions = filterMode === "ungraded" 
    ? questions.filter(q => !q.isGraded) 
    : questions;

  const handleCompetencyChange = (questionId: string, competency: "competent" | "not_yet") => {
    setQuestionEvaluations({
      ...questionEvaluations,
      [questionId]: { ...questionEvaluations[questionId as keyof typeof questionEvaluations], competency }
    });
  };

  const handleFeedbackChange = (questionId: string, feedback: string) => {
    setQuestionEvaluations({
      ...questionEvaluations,
      [questionId]: { ...questionEvaluations[questionId as keyof typeof questionEvaluations], feedback }
    });
  };

  const getAutoSuggestedOutcome = () => {
    const hasNotYetCompetent = Object.values(questionEvaluations).some(
      evaluation => evaluation.competency === "not_yet"
    );
    return hasNotYetCompetent ? "not_yet" : "competent";
  };

  const handleSaveDraft = () => {
    // In a real app, this would save to backend
    alert("Draft saved successfully");
  };

  const handlePublishResults = () => {
    // Validate all questions are evaluated
    const allEvaluated = Object.values(questionEvaluations).every(
      evaluation => evaluation.competency !== ""
    );
    if (!allEvaluated) {
      alert("Please evaluate all questions before publishing");
      return;
    }

    // Validate feedback is provided for Not Yet Competent answers
    const needsFeedback = Object.values(questionEvaluations).filter(
      evaluation => evaluation.competency === "not_yet" && evaluation.feedback.trim() === ""
    );
    if (needsFeedback.length > 0) {
      alert("Please provide feedback for all 'Not Yet Competent' evaluations");
      return;
    }

    onPublish({ evaluations: questionEvaluations, finalDecision });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 p-6 z-10">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onClose}
              className="flex items-center gap-2 text-slate-700 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Cancel Grading
            </button>
            <h2 className="text-slate-800">Grading Mode: {result.student}</h2>
          </div>
          
          <div className="border-t border-slate-200 pt-4 space-y-2 mb-4">
            <p className="text-slate-700">
              <span className="text-slate-500">Scenario:</span> Chemical Spill (Exam Mode)
            </p>
            <p className="text-slate-700">
              <span className="text-slate-500">Status:</span>{" "}
              <span className="text-amber-600">Pending Manual Review</span>
            </p>
          </div>

          {/* Filter */}
          <div className="flex items-center gap-4 pt-4 border-t border-slate-200">
            <span className="text-slate-700">Filter:</span>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="filter"
                checked={filterMode === "ungraded"}
                onChange={() => setFilterMode("ungraded")}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-slate-700">Show Ungraded Only</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="filter"
                checked={filterMode === "all"}
                onChange={() => setFilterMode("all")}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-slate-700">Show All Questions</span>
            </label>
          </div>
        </div>

        {/* Questions */}
        <div className="p-6 space-y-8">
          {filteredQuestions.map((question) => {
            const evaluation = questionEvaluations[question.id as keyof typeof questionEvaluations];
            const requiresFeedback = evaluation.competency === "not_yet";

            return (
              <div key={question.id} className="border-t-2 border-slate-300 pt-6">
                {/* Question Text */}
                <h3 className="text-slate-800 mb-6">
                  Q{question.number}. {question.text}
                </h3>

                {/* Student Answer */}
                <div className="mb-6">
                  <p className="text-slate-700 mb-2">STUDENT ANSWER:</p>
                  <div className="border border-slate-300 rounded-lg p-4 bg-white">
                    <p className="text-slate-700 italic">"{question.studentAnswer}"</p>
                  </div>
                </div>

                {/* Faculty Reference */}
                <div className="mb-6">
                  <p className="text-slate-700 mb-2">FACULTY REFERENCE (Model Answer):</p>
                  <div className="text-slate-600">
                    <p>&gt; {question.modelAnswer}</p>
                  </div>
                </div>

                {/* Evaluation */}
                <div className="bg-slate-50 border border-slate-300 rounded-lg p-6">
                  <p className="text-slate-800 mb-4">EVALUATION:</p>
                  
                  <div className="mb-4">
                    <p className="text-slate-700 mb-3">Assess Competency:</p>
                    <div className="space-y-2">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name={`competency-${question.id}`}
                          checked={evaluation.competency === "competent"}
                          onChange={() => handleCompetencyChange(question.id, "competent")}
                          className="w-4 h-4 text-green-600"
                        />
                        <span className="text-slate-700">
                          Competent <span className="text-slate-500">(Pass / Meets Standard)</span>
                        </span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name={`competency-${question.id}`}
                          checked={evaluation.competency === "not_yet"}
                          onChange={() => handleCompetencyChange(question.id, "not_yet")}
                          className="w-4 h-4 text-red-600"
                        />
                        <span className="text-slate-700">
                          Not Yet Competent <span className="text-slate-500">(Fail / Needs Improvement)</span>
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Faculty Feedback */}
                  <div>
                    <label className="block text-slate-700 mb-2">
                      Faculty Feedback {requiresFeedback && <span className="text-red-600">(Required for 'Not Yet Competent')</span>}:
                    </label>
                    <textarea
                      value={evaluation.feedback}
                      onChange={(e) => handleFeedbackChange(question.id, e.target.value)}
                      placeholder="Good point on proximity, but you missed the safety check aspect. In an investigation, safety comes before blame."
                      rows={3}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        requiresFeedback && evaluation.feedback.trim() === ""
                          ? "border-red-300 bg-red-50"
                          : "border-slate-300"
                      }`}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Overall Exam Outcome */}
        <div className="p-6 bg-slate-50 border-t-2 border-slate-300">
          <h3 className="text-slate-800 mb-4">OVERALL EXAM OUTCOME:</h3>
          
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-slate-700">
              <span className="text-slate-500">System Auto-Suggest:</span>{" "}
              <strong>
                {getAutoSuggestedOutcome() === "not_yet" 
                  ? "Not Yet Competent based on Q4" 
                  : "Competent"}
              </strong>
            </p>
          </div>

          <div className="mb-6">
            <p className="text-slate-700 mb-3">Final Decision:</p>
            <div className="flex gap-4">
              <label className="flex items-center gap-3 px-6 py-3 border-2 rounded-lg cursor-pointer transition-colors hover:bg-white">
                <input
                  type="radio"
                  name="final-decision"
                  checked={finalDecision === "competent"}
                  onChange={() => setFinalDecision("competent")}
                  className="w-5 h-5 text-green-600"
                />
                <span className="text-slate-700">COMPETENT</span>
              </label>
              <label className="flex items-center gap-3 px-6 py-3 border-2 rounded-lg cursor-pointer transition-colors hover:bg-white">
                <input
                  type="radio"
                  name="final-decision"
                  checked={finalDecision === "not_yet"}
                  onChange={() => setFinalDecision("not_yet")}
                  className="w-5 h-5 text-red-600"
                />
                <span className="text-slate-700">NOT YET COMPETENT</span>
              </label>
            </div>
          </div>

          <div className="flex gap-4 justify-center pt-4">
            <button
              onClick={handleSaveDraft}
              className="px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-white transition-colors"
            >
              Save Draft
            </button>
            <button
              onClick={handlePublishResults}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              PUBLISH RESULT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
