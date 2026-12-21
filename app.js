/* ==========================================================================
   Annamdevula Nissi Grace — Portfolio Logic & Verified Project Dossier
   Every metric, repository link, and live demo URL is grounded in the
   user's resume and public GitHub repositories.
   ========================================================================== */

const EMAIL = "nissipradeep1317@gmail.com";

const CATEGORIES = [
  "All",
  "ML & Research",
  "Full-Stack AI",
  "Apps & Systems",
  "Hackathon & Data",
];

// Minimal bespoke SVG covers for archive cards without raster artwork
const SVG_COVERS = {
  weather: `
    <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minimal geometric weather forecast diagram">
      <rect width="640" height="360" fill="#F2EFE8"/>
      <line x1="64" y1="265" x2="576" y2="265" stroke="#0F4C5C" stroke-opacity="0.2" stroke-width="1"/>
      <line x1="64" y1="205" x2="576" y2="205" stroke="#0F4C5C" stroke-opacity="0.14" stroke-dasharray="4 6"/>
      <line x1="64" y1="145" x2="576" y2="145" stroke="#0F4C5C" stroke-opacity="0.14" stroke-dasharray="4 6"/>
      <circle cx="176" cy="112" r="40" fill="#B4532A" fill-opacity="0.9"/>
      <circle cx="176" cy="112" r="56" fill="none" stroke="#B4532A" stroke-opacity="0.3" stroke-width="1.2"/>
      <path d="M96 226 C158 176, 212 190, 270 158 C332 124, 386 196, 448 166 C496 142, 532 162, 560 150" fill="none" stroke="#0F4C5C" stroke-width="3" stroke-linecap="round"/>
      <path d="M96 250 C158 228, 212 246, 270 218 C332 188, 386 242, 448 222 C496 206, 532 220, 560 210" fill="none" stroke="#0F4C5C" stroke-opacity="0.38" stroke-width="1.6" stroke-dasharray="5 5"/>
      <g fill="#0F4C5C">
        <rect x="108" y="278" width="42" height="14" rx="2" opacity="0.25"/>
        <rect x="168" y="278" width="42" height="22" rx="2" opacity="0.45"/>
        <rect x="228" y="278" width="42" height="32" rx="2" opacity="0.72"/>
        <rect x="288" y="278" width="42" height="26" rx="2" opacity="0.55"/>
        <rect x="348" y="278" width="42" height="18" rx="2" opacity="0.35"/>
        <rect x="408" y="278" width="42" height="28" rx="2" opacity="0.62"/>
        <rect x="468" y="278" width="42" height="20" rx="2" opacity="0.42"/>
      </g>
      <circle cx="270" cy="158" r="5" fill="#F2EFE8" stroke="#0F4C5C" stroke-width="2.5"/>
      <circle cx="448" cy="166" r="5" fill="#F2EFE8" stroke="#B4532A" stroke-width="2.5"/>
    </svg>`,
  tracker: `
    <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minimal geometric research roadmap tracker diagram">
      <rect width="640" height="360" fill="#F2EFE8"/>
      <g stroke="#0F4C5C" stroke-opacity="0.18" stroke-width="1">
        <line x1="88" y1="90" x2="552" y2="90"/>
        <line x1="88" y1="150" x2="552" y2="150"/>
        <line x1="88" y1="210" x2="552" y2="210"/>
        <line x1="88" y1="270" x2="552" y2="270"/>
      </g>
      <rect x="96" y="76" width="220" height="28" rx="4" fill="#0F4C5C"/>
      <rect x="328" y="76" width="90" height="28" rx="4" fill="#D8D2C5"/>
      <rect x="96" y="136" width="290" height="28" rx="4" fill="#0F4C5C" fill-opacity="0.78"/>
      <rect x="398" y="136" width="60" height="28" rx="4" fill="#B4532A"/>
      <rect x="96" y="196" width="180" height="28" rx="4" fill="#0F4C5C" fill-opacity="0.56"/>
      <rect x="288" y="196" width="130" height="28" rx="4" fill="#D8D2C5"/>
      <rect x="96" y="256" width="360" height="28" rx="4" fill="#0F4C5C" fill-opacity="0.28"/>
      <circle cx="514" cy="90" r="10" fill="#0F4C5C"/>
      <circle cx="514" cy="150" r="10" fill="#B4532A"/>
      <circle cx="514" cy="210" r="10" fill="none" stroke="#0F4C5C" stroke-width="2"/>
      <circle cx="514" cy="270" r="10" fill="none" stroke="#0F4C5C" stroke-opacity="0.4" stroke-width="2"/>
    </svg>`,
  awsml: `
    <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minimal geometric entity benchmark diagram">
      <rect width="640" height="360" fill="#F2EFE8"/>
      <g fill="none" stroke="#0F4C5C" stroke-opacity="0.25" stroke-width="1.2">
        <rect x="110" y="70" width="420" height="220" rx="2"/>
        <line x1="110" y1="180" x2="530" y2="180" stroke-dasharray="4 4"/>
        <line x1="320" y1="70" x2="320" y2="290" stroke-dasharray="4 4"/>
      </g>
      <g fill="#0F4C5C">
        <rect x="148" y="196" width="28" height="94" opacity="0.28"/>
        <rect x="190" y="162" width="28" height="128" opacity="0.45"/>
        <rect x="232" y="140" width="28" height="150" opacity="0.62"/>
        <rect x="274" y="122" width="28" height="168" opacity="0.78"/>
        <rect x="358" y="102" width="28" height="188" opacity="0.95"/>
        <rect x="400" y="148" width="28" height="142" opacity="0.52"/>
        <rect x="442" y="178" width="28" height="112" opacity="0.34"/>
      </g>
      <rect x="316" y="88" width="28" height="202" fill="#B4532A"/>
      <circle cx="330" cy="88" r="6" fill="#B4532A"/>
    </svg>`,
  dbms: `
    <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minimal geometric relational schema ER diagram">
      <rect width="640" height="360" fill="#F2EFE8"/>
      <path d="M220 120 L310 120 L310 180 L400 180" fill="none" stroke="#0F4C5C" stroke-width="1.8"/>
      <path d="M220 245 L310 245 L310 180" fill="none" stroke="#B4532A" stroke-width="1.8"/>
      <g>
        <rect x="78" y="76" width="142" height="88" rx="4" fill="#FFFFFF" stroke="#0F4C5C" stroke-width="1.8"/>
        <rect x="78" y="76" width="142" height="24" rx="3" fill="#0F4C5C"/>
        <line x1="94" y1="120" x2="188" y2="120" stroke="#D5CFC3" stroke-width="4"/>
        <line x1="94" y1="138" x2="164" y2="138" stroke="#D5CFC3" stroke-width="4"/>
      </g>
      <g>
        <rect x="78" y="200" width="142" height="88" rx="4" fill="#FFFFFF" stroke="#B4532A" stroke-width="1.8"/>
        <rect x="78" y="200" width="142" height="24" rx="3" fill="#B4532A"/>
        <line x1="94" y1="244" x2="194" y2="244" stroke="#D5CFC3" stroke-width="4"/>
        <line x1="94" y1="262" x2="152" y2="262" stroke="#D5CFC3" stroke-width="4"/>
      </g>
      <g>
        <rect x="400" y="114" width="162" height="132" rx="4" fill="#FFFFFF" stroke="#0F4C5C" stroke-width="1.8"/>
        <rect x="400" y="114" width="162" height="26" rx="3" fill="#0F4C5C"/>
        <line x1="418" y1="162" x2="536" y2="162" stroke="#D5CFC3" stroke-width="4"/>
        <line x1="418" y1="184" x2="512" y2="184" stroke="#D5CFC3" stroke-width="4"/>
        <line x1="418" y1="206" x2="528" y2="206" stroke="#D5CFC3" stroke-width="4"/>
        <line x1="418" y1="226" x2="486" y2="226" stroke="#D5CFC3" stroke-width="4"/>
      </g>
      <circle cx="310" cy="180" r="5" fill="#F2EFE8" stroke="#0F4C5C" stroke-width="2"/>
    </svg>`,
};

const PROJECTS = [
  {
    id: "bitcoin-aml",
    index: "01",
    title: "Strict-Inductive Elliptic Bitcoin AML Benchmark",
    subtitle: "Controlled chronological benchmarking of Feature, Graph, and Hybrid Quantum models",
    category: "ML & Research",
    year: "2026",
    featured: true,
    image: "./assets/bitcoin-aml.jpg",
    imageAlt: "Actual held-out test AUPRC benchmark bar chart across 9 models from the audited Elliptic Bitcoin execution",
    summary:
      "Audited PyTorch execution across 203,769 Bitcoin transactions and 234,355 directed edges (time steps 1–49). Compares tabular baselines, graph edge propagation, and a 4-qubit state-vector variational quantum circuit under strict-inductive splits with exact paired statistical testing.",
    metrics: [
      { value: "203,769", label: "Transactions" },
      { value: "+0.0731", label: "H1 Edge AUPRC Gain" },
      { value: "72", label: "Audited Runs" },
    ],
    stack: ["Python", "PyTorch", "Statistical Testing", "Jupyter", "Graph ML", "VQC"],
    githubUrl: "https://github.com/Annamdevula-Nissi-Grace/bitcoin-research-analysis",
    liveUrl: null,
    problem:
      "Detecting illicit cryptocurrency transactions under realistic temporal drift requires strict-inductive splits—avoiding the leakage common in random graph splits—and rigorous significance tests to distinguish real structural gains from seed noise.",
    highlights: [
      "Executed 72 verified benchmark runs across 165 model features and 234,355 source edges in plain PyTorch (custom graph propagation + 4-qubit state-vector VQC, no heavy external quantum wrappers).",
      "Hypothesis H1 (edge contribution): +0.073126 AUPRC improvement, 95% CI [0.0537, 0.0941], Hedges gz = 1.946, exact p = 0.001953 (Holm p = 0.003906), favoring graph edges in 10/10 seeds.",
      "Hypothesis H2 (VQC contribution): +0.005541 difference (exact p = 0.738, Holm p = 0.738, 5/10 seeds); secondary encoder robustness check showed +0.011015 (p = 0.295, 6/10 seeds).",
      "Reproducible audit trail generating dataset manifests, paired statistics JSON, per-run predictions, and exact seed-42 spot-check verification.",
    ],
    chart: {
      caption: "Paired Hypothesis Test Summary (Notebook Execution Outputs)",
      rows: [
        { label: "H1 · Graph Edge Gain", value: "+0.0731", pct: 92, tone: "accent" },
        { label: "H2 · VQC (Robustness)", value: "+0.0110", pct: 22, tone: "signal" },
        { label: "H2 · VQC (Primary)", value: "+0.0055", pct: 12, tone: "signal" },
      ],
    },
    limitation:
      "Reports an honest null result for H2: adding a 4-qubit VQC layer did not produce statistically significant gains over its matched classical counterpart under strict-inductive chronological evaluation.",
  },
  {
    id: "energy-theft",
    index: "02",
    title: "Energy Theft Detection System",
    subtitle: "Leakage-free XGBoost classification pipeline deployed with Gradio & Hugging Face Spaces",
    category: "ML & Research",
    year: "2025–2026",
    featured: true,
    image: "./assets/energy-theft.jpg",
    imageAlt: "Held-out test ROC curve (AUC = 0.9486) and confusion matrix (92.19% accuracy) from the Energy Theft XGBoost evaluation",
    summary:
      "Binary classification system (XGBoost + scikit-learn 1.6.1 preprocessing) classifying electricity usage as Normal or Abnormal (potential theft) across 8 features, achieving 92.19% held-out test accuracy (0.9486 ROC-AUC) with persisted Joblib artifacts and a Gradio interface.",
    metrics: [
      { value: "92.19%", label: "Test Accuracy" },
      { value: "0.9486", label: "Test ROC-AUC" },
      { value: "HF Space", label: "Gradio Web UI" },
    ],
    stack: ["Python", "XGBoost", "scikit-learn", "Pandas", "Joblib", "Gradio"],
    githubUrl: "https://github.com/Annamdevula-Nissi-Grace/Energy_Theft_Detection",
    liveUrl: "https://huggingface.co/spaces/nissipradeep1317/power_theft",
    problem:
      "Power utilities experience significant revenue loss and grid instability from undetected electricity theft. A transparent, leakage-free classifier with calibrated probability scores helps surface abnormal accounts quickly.",
    highlights: [
      "Trained and evaluated on a 1,600-record stratified split (80/20), fitting MinMaxScaler and OneHotEncoder strictly on the 8 training features (14 encoded inputs, zero target leakage).",
      "XGBoost achieved 92.19% held-out test accuracy, 0.9300 abnormal precision, 0.8815 abnormal F1, and 0.9486 ROC-AUC (outperforming the 90.00% Logistic Regression baseline).",
      "Includes reproducible train_pipeline.py, evaluation_metrics.json, held-out ROC & confusion matrix figure, and an interactive Gradio web interface hosted on Hugging Face Spaces.",
    ],
    limitation:
      "Built on a controlled academic utility benchmark; production grid rollout requires longitudinal smart-meter telemetry and drift monitoring.",
  },
  {
    id: "placementpilot",
    index: "03",
    title: "PlacementPilot AI",
    subtitle: "Live AI-powered placement & software engineering career preparation platform",
    category: "Full-Stack AI",
    year: "2026",
    featured: true,
    image: "./assets/placementpilot.jpg",
    imageAlt: "Live screenshot of the PlacementPilot AI dashboard showing Nissi's placement readiness metrics, tasks, and navigation suite",
    summary:
      "Production-style multi-screen web app deployed on Vercel helping engineering students organize placement readiness—combining live ATS resume keyword/metric scoring, persistent DSA tracking with per-problem approaches, Kanban job tracking, timed rubric mock interviews, and AI career coaching.",
    metrics: [
      { value: "LIVE", label: "Vercel Deployment" },
      { value: "12 Views", label: "Interactive Suite" },
      { value: "React/TS", label: "Type-Safe Build" },
    ],
    stack: ["TypeScript", "React", "Vite", "React Router", "LocalStorage"],
    githubUrl: "https://github.com/Annamdevula-Nissi-Grace/placementpilot-ai-dev",
    liveUrl: "https://placementpilot-ai-dev.vercel.app",
    problem:
      "Students preparing for software engineering placements scatter tasks across spreadsheets, resume tools, DSA trackers, and interview notes. PlacementPilot consolidates the workflow into one cohesive, zero-friction interface.",
    highlights: [
      "Live Resume Analyzer evaluates uploaded or pasted resume text for ATS keywords, action verbs, and quantified metric density with persistent version history.",
      "Interactive DSA tracker with topic/difficulty/search filters and per-problem algorithmic patterns, plus a stage-cycling Kanban Job Tracker and timed rubric-scored Mock Interview workspace.",
      "Publicly deployed and verified live at placementpilot-ai-dev.vercel.app.",
    ],
    limitation:
      "Persists user progress and resume evaluations locally in browser storage for instant zero-login access.",
  },
  {
    id: "pocketpilot",
    index: "04",
    title: "PocketPilot AI",
    subtitle: "Multi-currency personal finance assistant with Gemini AI, RLS privacy & 1-click Demo",
    category: "Full-Stack AI",
    year: "2026",
    featured: false,
    image: "./assets/pocketpilot.jpg",
    imageAlt: "Live screenshot of the PocketPilot AI financial dashboard displaying monthly income, expenses, remaining balance, and weekly spending trends",
    summary:
      "Full-stack personal finance assistant featuring a 1-click Interactive Demo Workspace alongside Supabase PostgreSQL Row Level Security, multi-currency expense tracking, receipt scanning, and Markdown financial breakdown tables.",
    metricLine: "LIVE on Vercel · 1-Click Demo + Supabase RLS",
    metrics: [
      { value: "LIVE", label: "Vercel Deployment" },
      { value: "1-Click", label: "Demo Workspace" },
      { value: "RLS", label: "PostgreSQL Security" },
    ],
    stack: ["TypeScript", "React", "Supabase", "PostgreSQL RLS", "Gemini AI"],
    githubUrl: "https://github.com/Annamdevula-Nissi-Grace/pocketpilot-ai-fin",
    liveUrl: "https://pocketpilotai-azure.vercel.app",
    problem:
      "Students and global travelers juggling multiple currencies struggle to log expenses consistently without exposing sensitive banking details.",
    highlights: [
      "1-click Interactive Demo Workspace lets recruiters immediately test adding/deleting transactions, receipt parsing, budget limits, and AI Markdown spending tables without creating an account.",
      "Cloud mode enforces Supabase PostgreSQL Row Level Security (RLS) and private receipt buckets so queries strictly isolate each user’s financial records.",
    ],
    limitation:
      "Demonstrates privacy-first personal finance architecture; not connected to live banking rails.",
  },
  {
    id: "flood-risk",
    index: "05",
    title: "Flood Risk Prediction & Geospatial System",
    subtitle: "ML classification, Folium mapping & transparent dataset-limit analysis",
    category: "ML & Research",
    year: "2026",
    featured: false,
    image: "./assets/flood-risk.jpg",
    imageAlt: "Actual Flood Risk Model Feature Importance bar chart and Decision Tree Confusion Matrix from the repository evaluation",
    summary:
      "Evaluates 4 classifiers across a balanced 10,000-row, 14-feature Indian flood dataset with GeoPandas, Shapely, and Folium interactive maps inside a Streamlit app—transparently documenting weak ROC-AUC separability.",
    metricLine: "CV F1 0.612 · Test Recall 0.654 · 10k rows",
    metrics: [
      { value: "10,000", label: "Observations" },
      { value: "0.6538", label: "Test Recall" },
      { value: "0.5094", label: "Test ROC-AUC" },
    ],
    stack: ["Python", "scikit-learn", "GeoPandas", "Folium", "Streamlit", "Joblib"],
    githubUrl: "https://github.com/Annamdevula-Nissi-Grace/flood-risk-prediction",
    liveUrl: null,
    problem:
      "Flood risk assessment combines rainfall, river discharge, elevation, land cover, and geographic coordinates. The project builds an interactive prediction and mapping tool while testing whether the dataset carries genuine predictive signal.",
    highlights: [
      "Compared Logistic Regression (F1 0.5469), Gradient Boosting (F1 0.5407), Random Forest (F1 0.5179), and tuned Decision Tree (CV F1 0.6120, Test Recall 0.6538).",
      "Interactive Streamlit + streamlit-folium UI accepting lat/lon and environmental inputs with probability, Low/Medium/High risk bands, and feature importance charts.",
      "Dataset audit verified 0 duplicates and 0 missing values across 5,057 flood vs 4,943 non-flood observations.",
    ],
    limitation:
      "Explicitly flags that Test ROC-AUC ≈ 0.51 indicates weak feature separability in the public academic dataset (missing soil moisture & distance-to-river). Not intended for operational flood warnings.",
  },
  {
    id: "solvyn",
    index: "06",
    title: "Solvyn — Adaptive Career Guide",
    subtitle: "Personalized daily plans, DSA paths, quizzes & company briefings",
    category: "Full-Stack AI",
    year: "2026",
    featured: false,
    image: "./assets/solvyn.jpg",
    imageAlt: "Live screenshot of Solvyn showing the generated Day 1 morning/afternoon/evening study plan, daily checklist, and target companies",
    summary:
      "Vite + React career prep application with a 1-click Instant Demo Workspace, adaptive student classification, structured daily study plans, 9 DSA topic paths with Socratic hints & solutions, scored quizzes, and company hiring briefings.",
    metricLine: "LIVE on Vercel · 1-Click Demo + React/Vite",
    metrics: [
      { value: "LIVE", label: "Vercel Deployment" },
      { value: "9 Topics", label: "DSA Learning Paths" },
      { value: "1-Click", label: "Demo Workspace" },
    ],
    stack: ["JavaScript", "React", "Vite", "React Router", "CSS"],
    githubUrl: "https://github.com/Annamdevula-Nissi-Grace/Solvyn",
    liveUrl: "https://solvyn-rho.vercel.app",
    problem:
      "Early-stage students often feel overwhelmed choosing what to study next for tech placements. Solvyn turns onboarding signals into a concrete daily plan.",
    highlights: [
      "1-click Instant Demo Workspace launches directly into an active Mixed-Target study dashboard with working daily plan generation, Socratic DSA hints, interview explanation scoring, and company briefings.",
      "Client-side storage persistence keeps study streaks, XP, and quiz history intact across sessions.",
      "Publicly deployed and verified live at solvyn-rho.vercel.app.",
    ],
    limitation:
      "Uses client-side local persistence rather than a multi-device cloud database.",
  },
  {
    id: "weather-flutter",
    index: "07",
    title: "Weather Predict — Flutter App",
    subtitle: "Global current conditions & 7-day forecast via Open-Meteo API",
    category: "Apps & Systems",
    year: "2026",
    featured: false,
    svgCover: SVG_COVERS.weather,
    summary:
      "Cross-platform Flutter/Dart weather client displaying live conditions, 7-day high/low forecasts, humidity, wind gusts, pressure, UV index, visibility, sunrise/sunset, °C/°F toggle, and 15-minute auto-refresh with zero API key setup.",
    metricLine: "Dart / Flutter · Open-Meteo Geocoding & Weather",
    metrics: [
      { value: "7-Day", label: "Forecast View" },
      { value: "15 min", label: "Auto-Refresh" },
      { value: "0 Keys", label: "Open-Meteo API" },
    ],
    stack: ["Flutter", "Dart", "REST API", "Open-Meteo"],
    githubUrl: "https://github.com/Annamdevula-Nissi-Grace/Weather_Predict_flutterminiproject",
    liveUrl: null,
    problem:
      "Build a lightweight, dependable weather app without paid API keys or bloated third-party SDKs, supporting worldwide city lookup.",
    highlights: [
      "Integrates Open-Meteo geocoding and weather endpoints with pull-to-refresh and 15-minute automatic updates.",
      "Dynamic weather-dependent backgrounds, condition icons, and instant Celsius/Fahrenheit conversion.",
    ],
    limitation:
      "Reflects the latest provider model updates from Open-Meteo rather than instantaneous local-station sensor feeds.",
  },
  {
    id: "lab-tracker",
    index: "08",
    title: "QFNN-FFD Research Lab Tracker",
    subtitle: "Shared 4-person research roadmap with locked progression & recall checks",
    category: "Apps & Systems",
    year: "2026",
    featured: false,
    image: "./assets/lab-tracker.jpg",
    imageAlt: "Live screenshot of the QFNN-FFD Research Lab 4-member team tracker portal",
    summary:
      "Collaborative web tool deployed on GitHub Pages for 3 students and 1 mentor to share real-time progress across a 12-week syllabus—featuring day-by-day locks, weekly revision quizzes, 5 spoiler-free recall prompts per completed day, streaks, and 89-day deadline math.",
    metricLine: "LIVE on GitHub Pages · 89-Day Deadline Engine",
    metrics: [
      { value: "12 Wks", label: "Locked Roadmap" },
      { value: "89 Days", label: "Buffer-Aware Counter" },
      { value: "5 Qs/day", label: "Recall Self-Check" },
    ],
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    githubUrl: "https://github.com/Annamdevula-Nissi-Grace/tracker",
    liveUrl: "https://annamdevula-nissi-grace.github.io/tracker/",
    problem:
      "Research reading groups lose momentum when progress lives in scattered chats. This tracker keeps every member aligned on daily milestones and accountability.",
    highlights: [
      "Game-style day lock ensures Day N+1 and Weekly Revision Quizzes only open after completing all topics and tasks.",
      "Live Team Progress view displays each member’s current day, streak, missed days, and completion feed.",
    ],
    limitation:
      "Gated by a lightweight team password for the 4 research lab members.",
  },
  {
    id: "awsml-hackathon",
    index: "09",
    title: "AWS ML Hackathon — Business Entity Task",
    subtitle: "Competitive machine learning submission",
    category: "Hackathon & Data",
    year: "2026",
    featured: false,
    svgCover: SVG_COVERS.awsml,
    summary:
      "Participated in the AWS ML Hackathon solving the business entity prediction problem, achieving a recorded benchmark score of 0.747 and rank 3,996.",
    metricLine: "Score 0.747 · Rank #3,996",
    metrics: [
      { value: "0.747", label: "Achieved Score" },
      { value: "#3,996", label: "Leaderboard Rank" },
      { value: "AWS ML", label: "Competition" },
    ],
    stack: ["Python", "Machine Learning", "Feature Engineering"],
    githubUrl: "https://github.com/Annamdevula-Nissi-Grace/awsml-hackathon-",
    liveUrl: null,
    problem:
      "Solve a competitive business entity prediction task under hackathon time constraints with measurable leaderboard scoring.",
    highlights: [
      "Submitted evaluated solution scoring 0.747 with an overall rank of 3,996.",
      "Maintained public GitHub repository documenting the milestone.",
    ],
    limitation:
      "The repository currently serves as a concise milestone record without the full training notebook attached.",
  },
  {
    id: "doctor-bills-dbms",
    index: "10",
    title: "Doctor Daily Bills — DBMS",
    subtitle: "Normalized 3NF relational schema & ER diagram for clinic billing",
    category: "Apps & Systems",
    year: "2024",
    featured: false,
    svgCover: SVG_COVERS.dbms,
    summary:
      "Designed a clean relational billing database for a clinic from first principles—translating operational requirements into ER diagrams and tables normalized to Third Normal Form (3NF) with strict primary and foreign key constraints.",
    metricLine: "SQL · ER Diagrams · 3NF Normalization",
    metrics: [
      { value: "3NF", label: "Normalization Level" },
      { value: "PK / FK", label: "Referential Integrity" },
      { value: "2024", label: "Academic DBMS" },
    ],
    stack: ["SQL", "ER Modeling", "3NF Normalization", "Relational Schema"],
    githubUrl: null,
    liveUrl: null,
    problem:
      "Manual clinic billing spreadsheets introduce duplicate patient entries and update anomalies. A normalized relational schema eliminates redundancy and protects data integrity.",
    highlights: [
      "Modeled entities, cardinalities, and relationships via full ER diagram design prior to table creation.",
      "Normalized tables through 1NF, 2NF, and 3NF with explicit primary/foreign keys for accurate billing queries.",
    ],
    limitation:
      "Documented academic database design project (no public code repository hosted on GitHub).",
  },
];

/* ==========================================================================
   State
   ========================================================================== */

const state = {
  category: "All",
  search: "",
  drawerIndex: -1,
  lastFocusedEl: null,
};

/* ==========================================================================
   DOM References
   ========================================================================== */

const filterGroup = document.getElementById("filterGroup");
const projectSearch = document.getElementById("projectSearch");
const featuredWrapper = document.getElementById("featuredWrapper");
const featuredList = document.getElementById("featuredList");
const archiveWrapper = document.getElementById("archiveWrapper");
const archiveLabelRow = document.getElementById("archiveLabelRow");
const archiveCount = document.getElementById("archiveCount");
const archiveGrid = document.getElementById("archiveGrid");
const emptyState = document.getElementById("emptyState");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

const drawer = document.getElementById("projectDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const drawerBody = document.getElementById("drawerBody");
const drawerFooter = document.getElementById("drawerFooter");
const drawerPos = document.getElementById("drawerPos");
const drawerPrev = document.getElementById("drawerPrev");
const drawerNext = document.getElementById("drawerNext");
const drawerClose = document.getElementById("drawerClose");

const toastEl = document.getElementById("toast");
let toastTimer = null;

/* ==========================================================================
   Helpers
   ========================================================================== */

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
    showToast(`Copied ${EMAIL}`);
  } catch {
    const temp = document.createElement("input");
    temp.value = EMAIL;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
    showToast(`Copied ${EMAIL}`);
  }
}

function arrowUpRight() {
  return `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`;
}

/* ==========================================================================
   Rendering: Filters & Projects
   ========================================================================== */

function getFilteredProjects() {
  const q = state.search.trim().toLowerCase();
  return PROJECTS.filter((p) => {
    const matchCat = state.category === "All" || p.category === state.category;
    if (!matchCat) return false;
    if (!q) return true;
    const haystack = [
      p.title,
      p.subtitle,
      p.category,
      p.summary,
      p.stack.join(" "),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

function renderFilters() {
  filterGroup.innerHTML = CATEGORIES.map((cat) => {
    const count =
      cat === "All"
        ? PROJECTS.length
        : PROJECTS.filter((p) => p.category === cat).length;
    const active = state.category === cat;
    return `
      <button
        type="button"
        class="filter-btn"
        data-category="${escapeHtml(cat)}"
        aria-pressed="${active}"
      >
        ${escapeHtml(cat)}<span class="filter-count">${count}</span>
      </button>
    `;
  }).join("");

  filterGroup.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.category;
      renderFilters();
      renderProjects();
    });
  });
}

function renderFeaturedSpread(p) {
  const metricsHtml = p.metrics
    .map(
      (m) => `
      <div class="metric-pair">
        <span class="metric-num">${escapeHtml(m.value)}</span>
        <span class="metric-lbl">${escapeHtml(m.label)}</span>
      </div>`
    )
    .join("");

  const stackHtml = p.stack
    .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
    .join("");

  return `
    <article class="case-spread reveal visible">
      <div class="case-media-wrap" data-open-id="${escapeHtml(p.id)}" role="button" tabindex="0" aria-label="Open case study for ${escapeHtml(p.title)}">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt)}" />
        <span class="case-media-tag">${escapeHtml(p.category)}</span>
      </div>

      <div>
        <div class="case-meta">
          <span class="case-index">CASE ${escapeHtml(p.index)}</span>
          <span>${escapeHtml(p.liveUpdated || p.year)}</span>
          ${p.liveStars > 0 ? `<span>★ ${p.liveStars}</span>` : ""}
          ${p.liveUrl ? `<span class="case-live-badge">● Live Demo</span>` : ""}
        </div>
        <h3 class="case-title">
          <button type="button" data-open-id="${escapeHtml(p.id)}">${escapeHtml(p.title)}</button>
        </h3>
        <p class="case-summary">${escapeHtml(p.summary)}</p>

        <div class="case-metrics">${metricsHtml}</div>
        <div class="tech-row">${stackHtml}</div>

        <div class="case-links">
          <button type="button" class="btn btn-primary btn-sm" data-open-id="${escapeHtml(p.id)}">
            Read Case Study
          </button>
          ${
            p.liveUrl
              ? `<a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Live Demo ${arrowUpRight()}</a>`
              : ""
          }
          ${
            p.githubUrl
              ? `<a href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">GitHub ${arrowUpRight()}</a>`
              : ""
          }
        </div>
      </div>
    </article>
  `;
}

function renderProjectCard(p) {
  const cover = p.image
    ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt)}" />`
    : p.svgCover;

  const metricLine =
    p.metricLine ||
    p.metrics.map((m) => `${m.value} ${m.label}`).slice(0, 2).join(" · ");

  return `
    <article class="project-card reveal visible">
      <div class="card-visual" data-open-id="${escapeHtml(p.id)}" role="button" tabindex="0" aria-label="Open details for ${escapeHtml(p.title)}">
        ${cover}
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span>${escapeHtml(p.index)} · ${escapeHtml(p.category)}</span>
          <span>${escapeHtml(p.liveUpdated || p.year)}${p.liveStars > 0 ? ` · ★ ${p.liveStars}` : ""}</span>
        </div>
        <h3 class="card-title">
          <button type="button" data-open-id="${escapeHtml(p.id)}">${escapeHtml(p.title)}</button>
        </h3>
        <p class="card-desc">${escapeHtml(p.summary)}</p>
        <div class="card-metric-line">${escapeHtml(metricLine)}</div>
        <div class="card-footer">
          <button type="button" class="inline-link" data-open-id="${escapeHtml(p.id)}">
            Case study →
          </button>
          <div class="card-link-group">
            ${
              p.liveUrl
                ? `<a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="inline-link">Live ${arrowUpRight()}</a>`
                : ""
            }
            ${
              p.githubUrl
                ? `<a href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="inline-link">Code ${arrowUpRight()}</a>`
                : ""
            }
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderProjects() {
  const filtered = getFilteredProjects();
  const isDefaultView = state.category === "All" && !state.search.trim();

  if (filtered.length === 0) {
    featuredWrapper.hidden = true;
    archiveWrapper.hidden = true;
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  if (isDefaultView) {
    const featured = filtered.filter((p) => p.featured);
    const others = filtered.filter((p) => !p.featured);
    featuredWrapper.hidden = false;
    archiveWrapper.hidden = false;
    featuredList.innerHTML = featured.map(renderFeaturedSpread).join("");
    archiveGrid.innerHTML = others.map(renderProjectCard).join("");
    archiveLabelRow.querySelector("span").textContent = "More Builds & Experiments";
    archiveCount.textContent = `${others.length} Projects`;
  } else {
    featuredWrapper.hidden = true;
    archiveWrapper.hidden = false;
    archiveGrid.innerHTML = filtered.map(renderProjectCard).join("");
    archiveLabelRow.querySelector("span").textContent =
      state.category === "All" ? "Search Results" : state.category;
    archiveCount.textContent = `${filtered.length} ${
      filtered.length === 1 ? "Project" : "Projects"
    }`;
  }

  bindOpenTriggers();
}

function bindOpenTriggers() {
  document.querySelectorAll("[data-open-id]").forEach((el) => {
    el.addEventListener("click", () => {
      const idx = PROJECTS.findIndex((p) => p.id === el.dataset.openId);
      if (idx >= 0) openDrawer(idx, el);
    });
    if (el.getAttribute("role") === "button") {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const idx = PROJECTS.findIndex((p) => p.id === el.dataset.openId);
          if (idx >= 0) openDrawer(idx, el);
        }
      });
    }
  });
}

/* ==========================================================================
   Slide-Over Case Study Drawer
   ========================================================================== */

function openDrawer(index, triggerEl) {
  state.drawerIndex = index;
  state.lastFocusedEl = triggerEl || document.activeElement;
  renderDrawerContent();
  drawer.classList.add("open");
  drawerBackdrop.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  drawerBackdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  drawerClose.focus();
}

function closeDrawer() {
  drawer.classList.remove("open");
  drawerBackdrop.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  drawerBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
    state.lastFocusedEl.focus();
  }
}

function stepDrawer(delta) {
  const n = PROJECTS.length;
  state.drawerIndex = (state.drawerIndex + delta + n) % n;
  renderDrawerContent();
  drawerBody.scrollTop = 0;
}

function renderDrawerContent() {
  const p = PROJECTS[state.drawerIndex];
  if (!p) return;

  drawerPos.textContent = `${String(state.drawerIndex + 1).padStart(2, "0")} / ${PROJECTS.length}`;

  const coverHtml = p.image
    ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt)}" />`
    : p.svgCover;

  const metricsHtml = p.metrics
    .map(
      (m) => `
      <div class="drawer-metric-cell">
        <span class="metric-num">${escapeHtml(m.value)}</span>
        <span class="metric-lbl" style="display:block;margin-top:2px">${escapeHtml(m.label)}</span>
      </div>`
    )
    .join("");

  const highlightsHtml = p.highlights
    .map((h) => `<li>${escapeHtml(h)}</li>`)
    .join("");

  const stackHtml = p.stack
    .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
    .join("");

  const chartHtml = p.chart
    ? `
      <div class="drawer-section">
        <h3>${escapeHtml(p.chart.caption)}</h3>
        <div class="bench-chart">
          ${p.chart.rows
            .map(
              (r) => `
            <div class="bench-row">
              <span class="bench-label">${escapeHtml(r.label)}</span>
              <div class="bench-track"><div class="bench-fill ${r.tone === "signal" ? "signal" : ""}" style="width:${r.pct}%"></div></div>
              <span class="bench-val">${escapeHtml(r.value)}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>`
    : "";

  drawerBody.innerHTML = `
    <div class="drawer-cover">${coverHtml}</div>
    <div class="drawer-kicker">${escapeHtml(p.index)} · ${escapeHtml(p.category)} · ${escapeHtml(p.year)}</div>
    <h2 class="drawer-title" id="drawerTitle">${escapeHtml(p.title)}</h2>
    <p class="drawer-subtitle">${escapeHtml(p.subtitle)}</p>

    <div class="drawer-metrics">${metricsHtml}</div>

    <div class="drawer-section">
      <h3>Problem &amp; Context</h3>
      <p>${escapeHtml(p.problem)}</p>
    </div>

    <div class="drawer-section">
      <h3>Implementation &amp; Verified Outcomes</h3>
      <ul class="drawer-list">${highlightsHtml}</ul>
    </div>

    ${chartHtml}

    <div class="drawer-section">
      <h3>Stack</h3>
      <div class="tech-row" style="margin-top:0">${stackHtml}</div>
    </div>

    <div class="drawer-note">
      <strong>Scope &amp; Honest Notes</strong>
      ${escapeHtml(p.limitation)}
    </div>
  `;

  drawerFooter.innerHTML = `
    ${
      p.liveUrl
        ? `<a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Live Demo ${arrowUpRight()}</a>`
        : ""
    }
    ${
      p.githubUrl
        ? `<a href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn ${p.liveUrl ? "btn-outline" : "btn-primary"} btn-sm">View Source on GitHub ${arrowUpRight()}</a>`
        : `<span class="mono" style="font-size:0.78rem;color:var(--ink-muted);align-self:center">Academic coursework deliverable (no public repo)</span>`
    }
    <button type="button" class="btn btn-ghost btn-sm" id="drawerCopyEmail">Copy Email</button>
  `;

  const dc = document.getElementById("drawerCopyEmail");
  if (dc) dc.addEventListener("click", copyEmail);
}

/* ==========================================================================
   Theme Toggle
   ========================================================================== */

const themeToggle = document.getElementById("themeToggle");
const themeIconMoon = document.getElementById("themeIconMoon");
const themeIconSun = document.getElementById("themeIconSun");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  themeIconMoon.hidden = isDark;
  themeIconSun.hidden = !isDark;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", isDark ? "#121416" : "#f6f4ef");
}

function initTheme() {
  const saved = localStorage.getItem("portfolio-theme");
  if (saved === "light" || saved === "dark") {
    applyTheme(saved);
  } else {
    applyTheme("light");
  }
  themeToggle.addEventListener("click", () => {
    const next =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("portfolio-theme", next);
  });
}

/* ==========================================================================
   Init & Event Wiring
   ========================================================================== */

/* ==========================================================================
   Live GitHub Sync (Zero-key public API, 1-hour cache, graceful fallback)
   ========================================================================== */

const GH_USER = "Annamdevula-Nissi-Grace";
const GH_CACHE_KEY = "ng_portfolio_gh_repos_v2";
const GH_CACHE_TTL_MS = 60 * 60 * 1000;
const BLOCKED_HOMEPAGES = new Set(["https://pocketpilot-ivory.vercel.app"]);

function formatUpdatedDate(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return `Updated ${d.toLocaleString("en-US", { month: "short", year: "numeric" })}`;
}

function applyGitHubRepos(repos) {
  if (!Array.isArray(repos) || repos.length === 0) return;

  const repoMap = new Map();
  repos.forEach((r) => {
    if (r && r.name) repoMap.set(r.name.toLowerCase(), r);
  });

  const countEl = document.getElementById("repoCountVal");
  if (countEl) countEl.textContent = String(repos.filter((r) => !r.fork).length);

  let changed = false;
  PROJECTS.forEach((p) => {
    if (!p.githubUrl) return;
    const slug = p.githubUrl.split("/").filter(Boolean).pop().toLowerCase();
    const repo = repoMap.get(slug);
    if (!repo) return;

    const updated = formatUpdatedDate(repo.pushed_at || repo.updated_at);
    if (updated && p.liveUpdated !== updated) {
      p.liveUpdated = updated;
      changed = true;
    }
    if (typeof repo.stargazers_count === "number" && p.liveStars !== repo.stargazers_count) {
      p.liveStars = repo.stargazers_count;
      changed = true;
    }
    const cleanHome = repo.homepage ? repo.homepage.trim().replace(/\/$/, "") : "";
    if (!p.liveUrl && cleanHome.startsWith("https://") && !BLOCKED_HOMEPAGES.has(cleanHome)) {
      p.liveUrl = cleanHome;
      changed = true;
    }
  });

  if (changed) {
    renderProjects();
    if (drawer.classList.contains("open")) renderDrawerContent();
  }
}

async function hydrateLiveGitHub() {
  try {
    const raw = localStorage.getItem(GH_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Date.now() - parsed.ts < GH_CACHE_TTL_MS && Array.isArray(parsed.data)) {
        applyGitHubRepos(parsed.data);
        return;
      }
    }
  } catch {
    // Ignore storage errors
  }

  try {
    const res = await fetch(`https://api.github.com/users/${GH_USER}/repos?per_page=100&sort=pushed`);
    if (!res.ok) return;
    const repos = await res.json();
    applyGitHubRepos(repos);
    try {
      localStorage.setItem(GH_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: repos }));
    } catch {
      // Ignore storage quota errors
    }
  } catch {
    // Graceful fallback to curated static snapshot
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderFilters();
  renderProjects();
  hydrateLiveGitHub();

  projectSearch.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProjects();
  });

  resetFiltersBtn.addEventListener("click", () => {
    state.category = "All";
    state.search = "";
    projectSearch.value = "";
    renderFilters();
    renderProjects();
  });

  drawerClose.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);
  drawerPrev.addEventListener("click", () => stepDrawer(-1));
  drawerNext.addEventListener("click", () => stepDrawer(1));

  document.addEventListener("keydown", (e) => {
    if (!drawer.classList.contains("open")) return;
    if (e.key === "Escape") closeDrawer();
    if (e.key === "ArrowLeft") stepDrawer(-1);
    if (e.key === "ArrowRight") stepDrawer(1);
  });

  document.getElementById("copyEmailHero").addEventListener("click", copyEmail);
  document.getElementById("copyEmailFooter").addEventListener("click", copyEmail);
  document.getElementById("printBtn").addEventListener("click", () => window.print());

  // Mobile nav toggle
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  mobileBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll spy for nav active indicator
  const sections = ["projects", "qualifications", "contact"].map((id) =>
    document.getElementById(id)
  );
  const navItems = [...navLinks.querySelectorAll(".nav-link")];
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navItems.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        }
      });
    },
    { rootMargin: "-30% 0px -55% 0px" }
  );
  sections.forEach((s) => s && spy.observe(s));

  // Subtle reveal observer for static sections
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
    revealObserver.observe(el);
  });
});
