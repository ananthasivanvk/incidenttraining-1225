import { useState } from "react";
import { ArrowLeft } from "lucide-react";

interface PracticeSetupProps {
  mode: "practice" | "exam";
  onBack: () => void;
  onLoadQuestions: (scenario: string, criterion: string, mode: "practice" | "exam") => void;
}

export function PracticeSetup({ mode, onBack, onLoadQuestions }: PracticeSetupProps) {
  const scenarios = ["Scenario 01: Carpenter Fall from Scaffold"];
  const [selectedScenario, setSelectedScenario] = useState(scenarios[0]);

  const criteria = [
    { id: "1.1", label: "1.1 Determine legislative requirements for incident investigation" },
    { id: "1.2", label: "1.2 Determine mandatory reporting requirements and procedures" },
    { id: "1.3", label: "1.3 Access organizational policies and procedures for incident investigation" },
    { id: "1.4", label: "1.4 Outline the different levels of investigation processes" },
    { id: "1.5", label: "1.5 Ensure incident investigation team meets competency requirements" },
    { id: "2.1", label: "2.1 Assess and secure the scene, ensuring that injured parties receive medical attention" },
    { id: "2.2", label: "2.2 Determine scope of investigation in accordance with regulatory requirements" },
    { id: "2.3", label: "2.3 Notify relevant regulatory bodies and management in accordance with requirements" },
    { id: "2.4", label: "2.4 Determine resources required for incident investigation" },
    { id: "3.1", label: "3.1 Inspect the incident site, equipment and other evidence" },
    { id: "3.2", label: "3.2 Collect and document witness statements and equipment logs" },
    { id: "3.3", label: "3.3 Collect and document photographs, measurements and security camera footage if available" },
    { id: "3.4", label: "3.4 Collect and review documentary evidence, company procedures and work instructions" },
    { id: "4.1", label: "4.1 Establish a time line of events leading up to the incident" },
    { id: "4.2", label: "4.2 Determine immediate cause of incident" },
    { id: "4.3", label: "4.3 Identify the underlying conditions and unsafe acts that contributed to the incident" },
    { id: "4.4", label: "4.4 Identify and flag intervention points on the time line to prevent incident re-occurrence" },
    { id: "4.5", label: "4.5 Determine root cause of incident" },
    { id: "4.6", label: "4.6 Recommend remedial actions to prevent re-occurrence of the incident" },
    { id: "5.1", label: "5.1 Compile incident investigation report according to organizational requirements" },
    { id: "5.2", label: "5.2 Document the incident in objective terms, providing evidence and rationale for conclusions" },
    { id: "5.3", label: "5.3 Make recommendations for remedial actions to prevent incident reoccurrence" },
    { id: "5.4", label: "5.4 Record completed incident report and submit to key personnel and governing bodies as required" },
  ];

  const [selectedCriterion, setSelectedCriterion] = useState(criteria[0].id);

  const handleLoadQuestions = () => {
    if (selectedScenario && selectedCriterion) {
      onLoadQuestions(selectedScenario, selectedCriterion, mode);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-700 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>

          <div className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg">
            Mode: {mode.toUpperCase()}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg shadow-lg border border-slate-200 p-8">
          {/* Step 1 */}
          <div className="mb-8">
            <h2 className="text-slate-800 mb-4">STEP 1: Select Scenario</h2>
            <select
              value={selectedScenario}
              onChange={(e) => setSelectedScenario(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Scenario"
            >
              {scenarios.map((scenario) => (
                <option key={scenario} value={scenario}>
                  {scenario}
                </option>
              ))}
            </select>
          </div>

          {/* Step 2 */}
          <div className="mb-8">
            <fieldset>
              <legend className="text-slate-800 mb-3">STEP 2: Select Performance Criterion</legend>
              <p className="text-slate-600 text-sm mb-6">
                (The questions you receive will be based on this specific skill area)
              </p>

              <select
                value={selectedCriterion}
                onChange={(e) => setSelectedCriterion(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Performance Criterion"
              >
                {criteria.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </fieldset>
          </div>

          {/* Load Button */}
          <button
            onClick={handleLoadQuestions}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg transition-colors"
          >
            Load Questions
          </button>
        </div>
      </div>
    </div>
  );
}