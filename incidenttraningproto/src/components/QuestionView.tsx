// src/components/QuestionView.tsx
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Clock } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { SubmissionConfirmationModal } from "./SubmissionConfirmationModal";
import questionBank, { Question } from "../data/questionbank";

interface QuestionViewProps {
  mode: "practice" | "exam";
  scenario: string;
  criterion: string;
  onBack: () => void;
  onSubmit?: () => void;
}

export function QuestionView({ mode, scenario, criterion, onBack, onSubmit }: QuestionViewProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null); // mcq-single
  const [multiSelected, setMultiSelected] = useState<number[]>([]); // mcq-multiselect
  const [textAnswer, setTextAnswer] = useState("");
  const [fileUpload, setFileUpload] = useState<File | null>(null); // dummy
  const [fiveWhysAnswers, setFiveWhysAnswers] = useState<{ question?: string; answer?: string }[]>([]);
  const [focusedWhy, setFocusedWhy] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [activeTab, setActiveTab] = useState("photo");
  const [timeRemaining, setTimeRemaining] = useState(860);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  // find question by criterion (pc). If multiple items match, pick first
  const question = useMemo(() => {
    const q = questionBank.find((qq) => qq.pc === criterion) as Question | undefined;
    return q ?? null;
  }, [criterion]);

  useEffect(() => {
    // reset per-question state whenever question changes
    setSelectedIndex(null);
    setMultiSelected([]);
    setTextAnswer("");
    setFileUpload(null);
    setShowFeedback(false);

    if (question && "student_whys" in question && Array.isArray((question as any).student_whys)) {
      setFiveWhysAnswers((question as any).student_whys.map(() => ({ question: "", answer: "" })));
    } else {
      setFiveWhysAnswers([]);
    }
  }, [question]);

  const toggleMulti = (idx: number) => {
    setMultiSelected((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  const answeredCount = useMemo(() => {
    if (!question) return 0;
    if (question.type === "mcq-single") return selectedIndex !== null ? 1 : 0;
    if (question.type === "mcq-multiselect") return multiSelected.length > 0 ? 1 : 0;
    if (question.type === "file-upload") return fileUpload ? 1 : 0;
    if (question.type === "5-whys") {
      return fiveWhysAnswers.every((w) => (w.question?.trim() || w.answer?.trim())) ? 1 : 0;
    }
    // fallback / text
    return textAnswer.trim() ? 1 : 0;
  }, [question, selectedIndex, multiSelected, fileUpload, fiveWhysAnswers, textAnswer]);

  const isCorrectMCQSingle = useMemo(() => {
    if (!question || question.type !== "mcq-single") return undefined;
    const correct = (question as any).correct as number[] | undefined;
    if (!correct || selectedIndex === null) return undefined;
    return correct.includes(selectedIndex);
  }, [question, selectedIndex]);

  const isCorrectMCQMulti = useMemo(() => {
    if (!question || question.type !== "mcq-multiselect") return undefined;
    const correct = (question as any).correct as number[] | undefined;
    if (!correct) return undefined;
    const a = [...multiSelected].sort();
    const b = [...correct].sort();
    if (a.length !== b.length) return false;
    return a.every((v, i) => v === b[i]);
  }, [question, multiSelected]);

  // overall status shown above submit button in Practice mode:
  // - "correct" / "incorrect" for MCQ types when answered
  // - "submitted" (neutral) for other types once answered
  const answerStatus = useMemo(() => {
    if (!question) return null;
    if (question.type === "mcq-single") {
      if (selectedIndex === null) return null;
      return isCorrectMCQSingle ? "correct" : "incorrect";
    }
    if (question.type === "mcq-multiselect") {
      if (multiSelected.length === 0) return null;
      return isCorrectMCQMulti ? "correct" : "incorrect";
    }
    // for file-upload, text and 5-whys show neutral status when answered
    if (answeredCount > 0) return "submitted";
    return null;
  }, [question, selectedIndex, multiSelected, isCorrectMCQSingle, isCorrectMCQMulti, answeredCount]);

  const handleSubmitClick = () => setShowSubmitModal(true);

  const buildSubmissionPayload = () => {
    const base: any = {
      pc: question?.pc ?? criterion,
      question_id: (question as any)?.question_id ?? null,
      scenario,
      type: question?.type ?? "mcq-single",
      timestamp: new Date().toISOString(),
    };

    if (!question) return base;

    switch (question.type) {
      case "mcq-single":
        base.answer = selectedIndex;
        base.correct = (question as any).correct ?? [];
        break;
      case "mcq-multiselect":
        base.answers = multiSelected;
        base.correct = (question as any).correct ?? [];
        break;
      case "file-upload":
        base.fileName = fileUpload?.name ?? null;
        break;
      case "5-whys":
        base.fiveWhys = fiveWhysAnswers;
        break;
      default:
        base.text = textAnswer;
        break;
    }
    return base;
  };

  const handleConfirmSubmit = () => {
    setShowSubmitModal(false);
    const payload = buildSubmissionPayload();
    // temporary: console log the payload; replace with API call when ready
    // eslint-disable-next-line no-console
    console.log("Submission payload:", payload);
    if (onSubmit) onSubmit();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // fallback question if nothing found in the bank
  const fallbackQuestion = {
    question: `No question mapped for "${criterion}". Select an action based on the scenario.`,
    type: "mcq-single",
    options: ["Secure scene and provide first aid", "Remove evidence", "Delay notification", "Document nothing"],
    correct: [0],
  } as any;

  const q = (question ?? fallbackQuestion) as any;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-full px-6 py-4 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-slate-700 hover:text-slate-900 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <h1 className="text-slate-800">{scenario} — Criterion {criterion}</h1>

          {mode === "exam" && (
            <div className="flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-200 rounded-lg">
              <Clock className="w-5 h-5 text-red-600" />
              <span className="text-red-600">Timer: {formatTime(timeRemaining)}</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-2 h-[calc(100vh-80px)]">
        {/* Left Panel */}
        <div className="bg-white border-r border-slate-200 overflow-y-auto">
          <div className="p-6">
            <h2 className="text-slate-800 mb-4">CONTEXT / ATTACHMENTS</h2>
            <div className="flex gap-2 mb-6 border-b border-slate-200">
              <button
                onClick={() => setActiveTab("description")}
                className={`px-4 py-2 transition-colors ${
                  activeTab === "description" ? "border-b-2 border-blue-600 text-blue-600" : "text-slate-600 hover:text-slate-800"
                }`}
              >
                Description
              </button>

              <button
                onClick={() => setActiveTab("photo")}
                className={`px-4 py-2 transition-colors ${
                  activeTab === "photo" ? "border-b-2 border-blue-600 text-blue-600" : "text-slate-600 hover:text-slate-800"
                }`}
              >
                Site Photo
              </button>
            </div>

            <div>
              {activeTab === "description" && (
                <div className="text-slate-700">
                  <p className="mb-4">
                    A carpenter was working on the second level of a scaffold to install window frames. While reaching for a hammer placed on a plank behind him, he lost his balance and fell six feet to the ground.
                  </p>
                  <p className="mb-4">
                    The investigation revealed that the guardrails on that specific section of the scaffold had been removed earlier in the day to haul up materials and were never replaced.
                  </p>
                </div>
              )}

              {activeTab === "photo" && (
                <div className="bg-slate-100 rounded-lg p-8 flex items-center justify-center min-h-[400px]">
                  <ImageWithFallback src="https://st.perplexity.ai/estatic/0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6eb613a7589cb018148d7af821db86bcd138e4e74c07b49e5001f271fae882b74c5efca1c3ba53c7b50a2f5da608b99d25" alt="Laboratory spill scene" className="max-w-full h-auto rounded-lg shadow-lg" />
                </div>
              )}
              
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="bg-white overflow-y-auto">
          <div className="p-6">
            <div className="mb-6"><span className="text-slate-500">Question mapped to criterion {criterion}</span></div>

            <h2 className="text-slate-800 mb-4">{q.question}</h2>

            {/* Hint shown in Practice mode */}
            {mode === "practice" && (
              q.type === "5-whys"
                ? (
                    focusedWhy !== null
                      ? (() => {
                          const key = `why_${focusedWhy + 2}`; // student_whys[] maps to why_2..why_5
                          const perWhy = q.hint && typeof q.hint === "object" ? q.hint[key] : undefined;
                          if (!perWhy) return null;

                          // If the hint entry is a plain string, show it.
                          if (typeof perWhy === "string") {
                            return (
                              <div className="mb-4 p-3 bg-slate-100 border border-slate-200 rounded-lg">
                                <div className="text-slate-500 text-xs font-semibold mb-1">Hint:</div>
                                <p className="text-slate-700 text-sm">{perWhy}</p>
                              </div>
                            );
                          }

                          // Prefer showing the per-why "question" then the "answer" if present.
                          const questionText = perWhy?.question;
                          const answerText = perWhy?.answer;

                          return (
                            <div className="mb-4 p-3 bg-slate-100 border border-slate-200 rounded-lg">
                              <div className="text-slate-500 text-xs font-semibold mb-1">Hint:</div>
                              {questionText && <p className="text-slate-700 font-semibold text-sm">{questionText}</p>}
                              {answerText && <p className="text-slate-700 text-sm mt-1">{answerText}</p>}
                            </div>
                          );
                        })()
                      : null
                  )
                : (typeof q.hint === "string" && (
                    <div className="mb-4 p-3 bg-slate-100 border border-slate-200 rounded-lg">
                      <div className="text-slate-500 text-xs font-semibold mb-1">Hint:</div>
                      <p className="text-slate-700 text-sm">{q.hint}</p>
                    </div>
                  ))
            )}

            {/* MCQ Single */}
            {q.type === "mcq-single" && Array.isArray(q.options) && (
              <div className="space-y-3 mb-8">
                {q.options.map((opt: string, idx: number) => (
                  <label key={idx} className={`flex items-start gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${selectedIndex === idx ? "border-blue-600 bg-blue-50" : "border-slate-300 hover:bg-slate-50"}`}>
                    <input type="radio" name="answer" checked={selectedIndex === idx} onChange={() => { setSelectedIndex(idx); if (mode === "practice") setShowFeedback(true); }} className="mt-1 w-5 h-5 text-blue-600" />
                    <span className="text-slate-700">{opt}</span>
                  </label>
                ))}
              </div>
            )}

            {/* MCQ Multi */}
            {q.type === "mcq-multiselect" && Array.isArray(q.options) && (
              <div className="space-y-3 mb-8">
                {q.options.map((opt: string, idx: number) => (
                  <label key={idx} className={`flex items-start gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${multiSelected.includes(idx) ? "border-blue-600 bg-blue-50" : "border-slate-300 hover:bg-slate-50"}`}>
                    <input type="checkbox" checked={multiSelected.includes(idx)} onChange={() => { toggleMulti(idx); if (mode === "practice") setShowFeedback(true); }} className="mt-1 w-5 h-5 text-blue-600" />
                    <span className="text-slate-700">{opt}</span>
                  </label>
                ))}
              </div>
            )}

            {/* FILE UPLOAD (dummy) */}
            {q.type === "file-upload" && (
              <div className="mb-8">
                <p className="text-slate-700 mb-3">{q.question}</p>
                <input type="file" onChange={(e) => setFileUpload(e.target.files?.[0] ?? null)} className="w-full" />
                {fileUpload && <p className="text-slate-700 mt-2">Selected file: {fileUpload.name}</p>}
              </div>
            )}

            {/* 5-WHYS */}
            {q.type === "5-whys" && (
              <div className="mb-8 space-y-4">
                <p className="text-slate-700 mb-2">{(q as any).why_1?.question}</p>
                <div className="p-3 bg-slate-50 rounded">{(q as any).why_1?.system_answer}</div>

                {(q as any).student_whys?.map((w: any, i: number) => (
                  <div key={i} className="grid gap-2">
                    <input
                      placeholder={w.question_placeholder}
                      value={fiveWhysAnswers[i]?.question ?? ""}
                      onChange={(e) => {
                        const copy = [...fiveWhysAnswers];
                        copy[i] = { ...copy[i], question: e.target.value };
                        setFiveWhysAnswers(copy);
                        if (mode === "practice") setShowFeedback(true);
                      }}
                      onFocus={() => setFocusedWhy(i)}
                      onBlur={() => setFocusedWhy(null)}
                      className="w-full px-3 py-2 border border-slate-300 rounded"
                    />
                    <textarea
                      placeholder={w.answer_placeholder}
                      value={fiveWhysAnswers[i]?.answer ?? ""}
                      onChange={(e) => {
                        const copy = [...fiveWhysAnswers];
                        copy[i] = { ...copy[i], answer: e.target.value };
                        setFiveWhysAnswers(copy);
                        if (mode === "practice") setShowFeedback(true);
                      }}
                      onFocus={() => setFocusedWhy(i)}
                      onBlur={() => setFocusedWhy(null)}
                      rows={3}
                      className="w-full px-3 py-2 border border-slate-300 rounded"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* TEXT fallback */}
            {(!["mcq-single", "mcq-multiselect", "file-upload", "5-whys"].includes(q.type)) && (
              <div className="mb-8">
                <textarea value={textAnswer} onChange={(e) => { setTextAnswer(e.target.value); if (mode === "practice") setShowFeedback(true); }} placeholder={q.placeholder ?? "Enter your response..."} rows={8} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700" />
              </div>
            )}

            {/* Practice feedback area (above submit) */}
            {mode === "practice" && answerStatus && (
              <div className="mb-4">
                {answerStatus === "correct" && (
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-800"><strong>Correct.</strong> Your answer matches the expected response.</p>
                  </div>
                )}
                {answerStatus === "incorrect" && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-800"><strong>Incorrect.</strong> Review the hint and try to understand the required response.</p>
                  </div>
                )}
                {answerStatus === "submitted" && (
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                    <p className="text-slate-700"><strong>Answer recorded.</strong> This response will be reviewed.</p>
                  </div>
                )}
              </div>
            )}

            {/* Submission */}
            <div className="flex gap-4 justify-end">
              <button
                onClick={onBack}
                className="px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmitClick}
                className="px-6 py-3 w-48 text-center bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                disabled={answeredCount === 0}
              >
                {mode === "exam" ? "Submit & Finish" : "Submit Answer"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Submission Confirmation Modal */}
      {showSubmitModal && (
        <SubmissionConfirmationModal questionsAnswered={answeredCount} totalQuestions={1} timeRemaining={formatTime(timeRemaining)} onCancel={() => setShowSubmitModal(false)} onConfirm={handleConfirmSubmit} />
      )}
    </div>
  );
}