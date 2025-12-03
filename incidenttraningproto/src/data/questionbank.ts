// src/data/questionBank.ts
export type MCQSingleQuestion = {
  pc: string;
  pc_title: string;
  scenario_id: string;
  question_id: string;
  question: string;
  type: "mcq-single";
  image?: string;
  options: string[];
  correct: number[]; // one index expected
  hint?: string;
};

export type MCQMultiQuestion = Omit<MCQSingleQuestion, "type"> & { type: "mcq-multiselect" };
export type FileUploadQuestion = {
  pc: string;
  pc_title: string;
  scenario_id: string;
  question_id: string;
  question: string;
  type: "file-upload";
  image?: string;
  form_download_url?: string;
  hint?: string;
};
export type FiveWhysQuestion = {
  pc: string;
  pc_title: string;
  scenario_id: string;
  question_id: string;
  question?: string;
  type: "5-whys";
  why_1: { question: string; system_answer?: string };
  student_whys: Array<{ why_number: number; question_placeholder: string; answer_placeholder: string }>;
  hint?: any;
};
export type TextQuestion = {
  pc: string;
  pc_title: string;
  scenario_id: string;
  question_id: string;
  question: string;
  type: "mcq-single" | "text"; // some entries map to text
  placeholder?: string;
  image?: string;
  hint?: string;
};

export type Question =
  | MCQSingleQuestion
  | MCQMultiQuestion
  | FileUploadQuestion
  | FiveWhysQuestion
  | TextQuestion;

export const questionBank: Question[] = [
  {
    pc: "1.1",
    pc_title: "Determine legislative requirements for incident investigation",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC1.1-Q1",
    question: "Which OSHAD-SF documents define the legislative requirements for incident investigation in Abu Dhabi?",
    type: "mcq-multiselect",
    image: "![Regulatory Docs Placeholder](<IMAGE_PLACEHOLDER>)",
    options: [
      "OSHAD-SF Mechanism 11 (Incident Notification & Investigation)",
      "OSHAD-SF Element 7 – Incident Investigation & Reporting",
      "OSHAD-SF Code of Practice (CoP) related to incident investigation and reporting",
      "Federal Law on Cybersecurity (unrelated)"
    ],
    correct: [0, 1, 2],
    hint: "Choose the OSHAD mechanisms / elements and CoPs that explicitly cover incident reporting and investigation."
  },
  {
    pc: "1.2",
    pc_title: "Determine mandatory reporting requirements and procedures",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC1.2-Q1",
    question: "Provide the mandatory reporting requirements and procedures for different types of incidents as per ADOSH SF requirements.",
    type: "mcq-multiselect",
    image: "",
    options: [
      "Form G: Report serious incidents (fatality or serious injury) within 24 hours; serious injury within 3 working days",
      "Form G1: Submit investigation report for serious incidents within 30 days",
      "Form G2: Internal investigation for non-serious incidents",
      "Schedule A: Serious Dangerous Occurrences",
      "Schedule B: Serious Injuries",
      "Schedule C: Serious Occupational Illnesses/Diseases"
    ],
    correct: [0,1,2,3,4,5],
    hint: "Refer to ADOSH SF: Form G for notification, Form G1 for investigation, Form G2 for minor incidents, and Schedules A/B/C for classifications."
  },
  {
    pc: "1.3",
    pc_title: "Access organizational policies and procedures for incident investigation",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC1.3-Q1",
    question: "Access chosen workplace policies and procedures for incident investigation and confirm if they include: immediate reporting, escalation to MOE EHS Directorate for serious cases, investigation timelines, evidence preservation, and lessons learned sharing.",
    type: "mcq-single",
    image: "",
    options: [
      "Yes — it includes all required elements",
      "Partially — some elements are missing or unclear",
      "No — it lacks the required elements",
      "Not applicable"
    ],
    correct: [1],
    hint: "Check if the procedure covers immediate reporting, escalation, investigation timelines, evidence preservation, and sharing lessons learned."
  },
  {
    pc: "1.4",
    pc_title: "Outline the different levels of investigation processes",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC1.4-Q2",
    question: "Which of these best describes the difference between Minor, Serious and Major investigation levels?",
    type: "mcq-multiselect",
    image: "",
    options: [
      "Minor: Quick supervisory review, limited evidence collection",
      "Serious: Formal evidence collection, regulator notification, multi-disciplinary team",
      "Major: Executive/board-level inquiry with external stakeholders and detailed public reporting",
      "All levels require immediate public press release"
    ],
    correct: [0,1,2],
    hint: "Select descriptions that correctly map to investigation scale and stakeholder engagement."
  },
  {
    pc: "1.5",
    pc_title: "Ensure incident investigation team meets competency requirements",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC1.5-Q1",
    question: "Which competencies are REQUIRED for members of the incident investigation team? (Select at least five — multi-select allowed.)",
    type: "mcq-multiselect",
    image: "",
    options: [
      "Knowledge of OSHAD requirements and Mechanism 11",
      "Root cause analysis skills (5-Why, fishbone)",
      "Evidence preservation and chain-of-custody handling",
      "Ability to operate site cranes",
      "Witness interview techniques",
      "Report writing and Form G / G1 completion"
    ],
    correct: [0,1,2,4,5],
    hint: "Choose competencies related to investigation skills, not necessarily operational equipment operation."
  },
  {
    pc: "2.1",
    pc_title: "Assess and secure the scene, ensuring that injured parties receive medical attention",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC2.1-Q1",
    question: "Upon arrival at the scene, which sequence of actions is most appropriate?",
    type: "mcq-single",
    image: "![First Responder Scene](<IMAGE_PLACEHOLDER>)",
    options: [
      "Secure scene, isolate hazard, provide first aid, preserve evidence and limit access",
      "Begin evidence collection immediately before assisting injured persons",
      "Notify the media first, then secure scene",
      "Wait for the injured person to recover before taking any action"
    ],
    correct: [0],
    hint: "Life-saving actions and scene safety come before detailed investigation activities."
  },
  {
    pc: "2.2",
    pc_title: "Determine scope of investigation in accordance with regulatory requirements",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC2.2-Q1",
    question: "Download and complete OSHAD Form G (Serious Incident Notification) based on this scenario, then upload the completed form.",
    type: "file-upload",
    image: "",
    form_download_url: "<FORM_G_DOWNLOAD_URL>",
    options: [],
    correct: [],
    hint: "Form G must include incident classification, immediate actions taken, and initial notifier details."
  },
  {
    pc: "2.3",
    pc_title: "Notify relevant regulatory bodies and management in accordance with requirements",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC2.3-Q1",
    question: "What is the correct order to manage notifications for a serious incident?",
    type: "mcq-single",
    image: "",
    options: [
      "Secure scene & provide first aid → Notify SRA (regulator) → Notify site management and HSE lead",
      "Notify SRA first, then secure scene and treat injured",
      "Notify only internal HR and wait 72 hours",
      "Publicly disclose incident on social media before notifying regulator"
    ],
    correct: [0],
    hint: "Regulatory notification should follow immediate life-safety and scene preservation steps and occur promptly."
  },
  {
    pc: "2.4",
    pc_title: "Determine resources required for incident investigation",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC2.4-Q1",
    question: "Which of the following items should be included in a standard incident investigation kit? (Select all that apply.)",
    type: "mcq-multiselect",
    image: "",
    options: [
      "Digital camera or smartphone for photos",
      "Measuring tape / laser measure",
      "Evidence bags and labels",
      "Snacks and soft drinks",
      "Personal protective equipment (PPE) for investigators",
      "Blank incident forms (Form G and G1)"
    ],
    correct: [0,1,2,4,5],
    hint: "Include tools to document, measure, preserve evidence, and the forms needed for official reporting."
  },
  {
    pc: "3.1",
    pc_title: "Inspect the incident site, equipment and other evidence",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC3.1-Q1",
    question: "When inspecting the scaffold and immediate area after the fall, which observations are most relevant? (Select three.)",
    type: "mcq-multiselect",
    image: "![Scaffold Closeup](<IMAGE_PLACEHOLDER>)",
    options: [
      "Presence/absence of guardrails at the area where the worker fell",
      "Position of tools (e.g., hammer) relative to the worker's position",
      "Worker's bank account details",
      "Condition of scaffold planks and connections",
      "Weather conditions from last month"
    ],
    correct: [0,1,3],
    hint: "Focus on physical evidence that directly relates to how the fall occurred."
  },
  {
    pc: "3.2",
    pc_title: "Collect and document witness statements and equipment logs",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC3.2-Q1",
    question: "Which details are essential to collect in a witness statement? (Select all that apply.)",
    type: "mcq-multiselect",
    image: "",
    options: [
      "Witness full name and contact details",
      "What the witness saw and the exact time",
      "Witnesses' opinions about company policies (not relevant)",
      "Whether the witness used any equipment and observed scaffold modification"
    ],
    correct: [0,1,3],
    hint: "Collect identifiers, observations of events, times, and any actions the witness observed."
  },
  {
    pc: "3.3",
    pc_title: "Collect and document photographs, measurements and security camera footage",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC3.3-Q1",
    question: "Which photographic shots are most important to capture at the scene? (Select all that apply.)",
    type: "mcq-multiselect",
    image: "![Photo Shots Placeholder](<IMAGE_PLACEHOLDER>)",
    options: [
      "Overall scene wide-shot showing scaffold and surroundings",
      "Close-up of the scaffold section where guardrails are missing",
      "Measurements showing fall height and distances to edge",
      "Photograph of unrelated office documents"
    ],
    correct: [0,1,2],
    hint: "Capture wide context, close detail on missing safety features and exact measurements."
  },
  {
    pc: "3.4",
    pc_title: "Collect and review documentary evidence, company procedures and work instructions",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC3.4-Q1",
    question: "Which documents should be requested and reviewed as part of the investigation? (Select all that apply.)",
    type: "mcq-multiselect",
    image: "",
    options: [
      "Scaffold modification / erection procedure",
      "Daily safety checklists for the scaffold",
      "Worker training and competency records on working at height",
      "Employee private medical history (not relevant)"
    ],
    correct: [0,1,2],
    hint: "Request documents that show required controls, checks and worker training relevant to scaffold work."
  },
  {
    pc: "4.1",
    pc_title: "Establish a time line of events leading up to the incident",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC4.1-Q1",
    question: "Select the correct sequence of events for the timeline based on the scenario.",
    type: "mcq-single",
    image: "",
    options: [
      "Guardrails removed for material hauling → Worker placed tools on plank behind him → Worker reached for hammer → Worker lost balance and fell",
      "Worker fell → Guardrails removed → Tools placed → Worker reached for hammer",
      "Tools placed after the fall → Guardrails removed after fall → Worker reached for hammer",
      "Guardrails present throughout → Worker slipped for no reason"
    ],
    correct: [0],
    hint: "Order should show modification (guardrail removal), tool placement, reaching, and fall."
  },
  {
    pc: "4.2",
    pc_title: "Determine immediate cause of incident",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC4.2-Q1",
    question: "What is the immediate cause of the fall in this scenario?",
    type: "mcq-single",
    image: "![Missing Guardrail Closeup](<IMAGE_PLACEHOLDER>)",
    options: [
      "Guardrails were removed and not replaced at the working location",
      "The worker had no lunch",
      "The scaffold was brand new and inspected",
      "The site had perfect housekeeping"
    ],
    correct: [0],
    hint: "Immediate cause is the direct factor that allowed the fall to occur — missing guardrail at that position."
  },
  {
    pc: "4.3",
    pc_title: "Identify the underlying conditions and unsafe acts",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC4.3-Q1",
    question: "Which of the following are underlying conditions or unsafe acts that contributed to the incident? (Select all that apply.)",
    type: "mcq-multiselect",
    image: "",
    options: [
      "Scaffold guardrails removed to haul materials and not replaced",
      "Worker reached behind for a hammer while on an unprotected edge",
      "Adequate supervision and verification of scaffold safety",
      "No procedure controlling who removes/replaces guardrails"
    ],
    correct: [0,1,3],
    hint: "Look for system failures (procedures, supervision) and the unsafe act by the worker."
  },
  {
    pc: "4.4",
    pc_title: "Identify and flag intervention points on the timeline",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC4.4-Q1",
    question: "Which intervention point on the timeline would most effectively prevent this type of incident?",
    type: "mcq-single",
    image: "",
    options: [
      "Ensure guardrails are immediately replaced after material hauling before any work resumes",
      "Only provide helmets after the incident",
      "Require workers to carry fewer tools",
      "Decrease the number of site supervisors"
    ],
    correct: [0],
    hint: "Intervention should remove the hazard before workers resume work at height."
  },
  {
    pc: "4.5",
    pc_title: "Determine root cause of incident",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC4.5-Q1",
    question: "Perform a 5-Whys analysis for why guardrails were removed and not replaced.",
    type: "5-whys",
    why_1: {
      question: "Why did the worker fall from the scaffold?",
      system_answer: "Because the guardrails were removed and not replaced."
    },
    student_whys: [
      {
        why_number: 2,
        question_placeholder: "Enter your second WHY question",
        answer_placeholder: "Enter your answer"
      },
      {
        why_number: 3,
        question_placeholder: "Enter your third WHY question",
        answer_placeholder: "Enter your answer"
      },
      {
        why_number: 4,
        question_placeholder: "Enter your fourth WHY question",
        answer_placeholder: "Enter your answer"
      },
      {
        why_number: 5,
        question_placeholder: "Enter your fifth WHY question",
        answer_placeholder: "Enter your answer"
      }
    ],
    hint: {
      why_2: {
        question: "Why were guardrails removed?",
        answer: "To allow material hauling."
      },
      why_3: {
        question: "Why was material hauling done without replacing guardrails?",
        answer: "Because there was no clear procedure requiring immediate replacement."
      },
      why_4: {
        question: "Why was there no clear procedure?",
        answer: "Because the safety management system lacked a control for guardrail replacement."
      },
      why_5: {
        question: "Why did the safety management system lack this control?",
        answer: "Because organizational oversight failed to identify this procedural gap."
      }
    }
  },
  {
    pc: "4.6",
    pc_title: "Recommend remedial actions to prevent re-occurrence",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC4.6-Q1",
    question: "Which combination of remedial actions best addresses the root causes and immediate hazards? (Select all that apply.)",
    type: "mcq-multiselect",
    image: "",
    options: [
      "Implement a scaffolding tag/permit system requiring guardrail replacement before work resumes",
      "Conduct daily toolbox talks focused on fall protection and scaffold safety",
      "Mandate immediate replacement of safety barriers after material loading",
      "Purchase new office furniture"
    ],
    correct: [0,1,2],
    hint: "Choose actions that address procedure, behaviour and physical controls."
  },
  {
    pc: "5.1",
    pc_title: "Compile investigation report",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC5.1-Q1",
    question: "Download and complete Form G1 — Incident Investigation Report (structured report) and upload the completed form.",
    type: "file-upload",
    image: "",
    form_download_url: "<FORM_G1_DOWNLOAD_URL>",
    options: [],
    correct: [],
    hint: "Ensure your Form G1 includes timeline, evidence references (photos, witness statements), root cause analysis and SMART remedial actions."
  },
  {
    pc: "5.2",
    pc_title: "Compile investigation report",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC5.1-Q2",
    question: "Download and complete Form G1 — Incident Investigation Report (structured report) and upload the completed form.",
    type: "file-upload",
    image: "",
    form_download_url: "<FORM_G1_DOWNLOAD_URL>",
    options: [],
    correct: [],
    hint: "Ensure your Form G1 includes timeline, evidence references (photos, witness statements), root cause analysis and SMART remedial actions."
  },
  {
    pc: "5.3",
    pc_title: "Compile investigation report",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC5.1-Q3",
    question: "Download and complete Form G1 — Incident Investigation Report (structured report) and upload the completed form.",
    type: "file-upload",
    image: "",
    form_download_url: "<FORM_G1_DOWNLOAD_URL>",
    options: [],
    correct: [],
    hint: "Ensure your Form G1 includes timeline, evidence references (photos, witness statements), root cause analysis and SMART remedial actions."
  },
  {
    pc: "5.4",
    pc_title: "Compile investigation report",
    scenario_id: "PRA-01",
    question_id: "PRA-01-PC5.1-Q4",
    question: "Download and complete Form G1 — Incident Investigation Report (structured report) and upload the completed form.",
    type: "file-upload",
    image: "",
    form_download_url: "<FORM_G1_DOWNLOAD_URL>",
    options: [],
    correct: [],
    hint: "Ensure your Form G1 includes timeline, evidence references (photos, witness statements), root cause analysis and SMART remedial actions."
  }
];

export default questionBank;