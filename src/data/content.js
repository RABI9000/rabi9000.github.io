// All content is sourced directly from Rabi Shaikh's résumé.

export const profile = {
  name: "Rabi Shaikh",
  first: "Rabi",
  last: "Shaikh",
  roles: ["Software Engineer", "Product Builder", "Tech Enthusiast", "Lifelong Learner"],
  tagline:
    "I'm an engineer who sits at the intersection of AI and software development. I love taking ideas from the drawing board and turning them into useful products that people can actually use. What excites me most is creating practical solutions that solve real problems, make people's lives a little easier, and deliver meaningful results. I believe technology is at its best when it's not only innovative, but genuinely useful to the people it's built for.",
  location: "Doha, Qatar",
  email: "mohammad.rabi100@gmail.com",
  phoneQatar: "+974 5179 9355",
  phoneIndia: "+91 9137181213",
  github: "https://github.com/RABI9000",
  linkedin: "https://www.linkedin.com/in/rabishaikh/",
  resume: "/Mohammad-Rabi-Shaikh-Resume.pdf",
  availability: [
    "Available immediately",
    "Qatar resident · valid QID",
    "No visa sponsorship required",
  ],
};

export const about = {
  body: [
    "I'm Rabi — a recent Information Technology graduate from VJTI Mumbai, one of India's oldest and most competitive engineering schools. I got into this field because I love seeing an idea evolve from a simple concept into something people genuinely use and rely on.",
    "What I enjoy most is building things end-to-end. Whether it's developing an AI-powered solution, creating a web application, or turning a complex problem into a simple user experience, I like being involved throughout the journey. During my engineering, I spent three years leading marketing and editorial teams, which taught me how to communicate clearly, think from the user's perspective, and turn complicated ideas into outcomes people actually care about.",
    "I thrive in fast-moving environments, enjoy learning new things, and love working with people from different backgrounds. Based in Doha with a valid QID, I'm available for immediate joining.",
  ],
};

// Headline metrics — recruiter candy, all pulled from real project results.
export const stats = [
  { value: "92.4", suffix: "%", label: "LSTM accuracy on live pH sensor streams", context: "Sakura Biotech" },
  { value: "27", suffix: "%", label: "Irrigation water saved, zero stress days", context: "AquaSense" },
  { value: "60", suffix: "%", label: "Manual security triage effort removed", context: "DevSecOps Scanner" },
  { value: "100", suffix: "+", label: "Repositories validated end-to-end", context: "DevSecOps Scanner" },
];

export const skills = [
  {
    group: "Languages",
    items: ["Python", "JavaScript", "SQL", "C / C++", "HTML / CSS"],
  },
  {
    group: "ML & Data",
    items: ["TensorFlow", "XGBoost", "scikit-learn", "Pandas", "NumPy", "LSTM", "Random Forest", "SMOTE"],
  },
  {
    group: "Web & Frameworks",
    items: ["React", "Flask", "FastAPI", "Express.js", "Chart.js", "REST APIs", "WebSockets"],
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS EC2", "Docker", "Git", "GitHub Actions", "MongoDB", "MySQL"],
  },
  {
    group: "Tools",
    items: ["Streamlit", "Power BI", "Linux", "Raspberry Pi", "VS Code"],
  },
];

// Relevant coursework from the B.E. (Information Technology) at VJTI.
export const courses = [
  "Data Structures & Algorithms",
  "Operating Systems",
  "Computer Networks",
  "Database Management Systems",
  "Object-Oriented Programming",
  "Software Engineering",
  "Machine Learning",
  "Deep Learning",
  "Big Data Analytics",
  "Cloud Computing",
  "Artificial Intelligence",
  "Cyber Security",
  "Project Management",
];

export const experience = [
  {
    company: "Sakura Biotech",
    role: "Machine Learning Intern",
    mode: "On-site · Mumbai, India",
    period: "Jun 2025 – Aug 2025",
    repo: "https://github.com/RABI9000?tab=repositories",
    summary:
      "Owned a pH-monitoring platform for live biotech production from end to end — from the LSTM model all the way to the dashboard the team actually watched on the floor.",
    points: [
      "Designed and trained a 64–32 LSTM on 1,400+ synthetic pH readings (6.0–8.5), validated against live EZO-pH sensor streams — 92.4% accuracy (MAE 0.12, RMSE 0.05) at sub-100ms inference.",
      "Shipped a full-stack monitoring system: React + Chart.js frontend, Flask / FastAPI backend over 10 REST endpoints, MongoDB persistence, and WebSocket live dashboards consuming Raspberry Pi streams every 10s.",
      "Implemented live analytics across the 0–14 range with 50-reading rolling pattern analysis, real-time anomaly detection, and 1,000-reading buffered visualisation across continuous production batches.",
      "Deployed to AWS EC2 with automated model-governance hooks and KPI dashboards, enabling data-driven process correction for ongoing biotech operations.",
    ],
    stack: ["LSTM", "TensorFlow", "React", "FastAPI", "MongoDB", "WebSockets", "AWS EC2", "Raspberry Pi"],
  },
];

export const projects = [
  {
    name: "AquaSense",
    subtitle: "Smart Irrigation Platform",
    period: "Apr 2026",
    badge: "Final-year B.E. project",
    blurb:
      "A satellite-driven irrigation system running on a real 1.2-acre farm in Ahmednagar — my final-year project, built under Prof. V. B. Nikam (HoD, CE/IT at VJTI).",
    points: [
      "Trained a 100-tree Random Forest on historical soil data and Sentinel-1 SAR satellite readings to forecast moisture with confidence bands (RMSE ≈ 0.0095).",
      "Wired in Open-Meteo 7-day forecasts so the scheduler skips watering before rain; used FAO crop coefficients for 30+ crops to tailor needs per growth stage — 27% less water, zero stress days.",
      "Wrote a batch optimiser that collapsed 196 tiny triggers into 71 practical pump events — fewer cycles, same coverage, nothing below the critical threshold.",
      "Shipped as a Flask web app with a Leaflet satellite map, live weather cards, per-crop tables, model-comparison plots, and a one-click schedule simulator.",
    ],
    stack: ["Python", "Flask", "scikit-learn", "Sentinel-1 SAR", "Open-Meteo API", "Leaflet"],
    metric: { value: "27%", label: "water saved" },
    accent: "mint",
    preview: "/previews/aquasense.svg",
    liveUrl: "https://aquasense-ip52.onrender.com/",
  },
  {
    name: "Flow",
    subtitle: "Multimodal HCI Workspace",
    period: "2025",
    badge: "Human–computer interaction",
    blurb:
      "A real tasks-and-notes workspace you can run hands-free — talk to it, steer it with hand gestures over your webcam, or fall back to keyboard and mouse whenever you like.",
    points: [
      "Reads hand gestures right in the browser with MediaPipe Hands: make a fist to grab a Kanban card, move your hand to carry it, open your palm to drop it into a column — no mouse required.",
      "Voice control through the Web Speech API handles the whole flow — \"add task\", \"move X to done\", or \"start dictation\" to stream speech straight into the note you're editing.",
      "Pinch to zoom note text, swipe to scroll, and every action lands in a replayable timeline that records the source, the intent and a full snapshot you can play back.",
      "Shipped frontend-only: React + Vite with everything running in-browser on localStorage, so it deploys as a static bundle with no server to babysit.",
    ],
    stack: ["React", "Vite", "MediaPipe Hands", "Web Speech API", "localStorage"],
    metric: { value: "3-in-1", label: "voice · gesture · keyboard" },
    accent: "amber",
    preview: "/previews/flow.svg",
    repo: "https://github.com/RABI9000/flow-multimodal-hci",
  },
  {
    name: "Intelligent DevSecOps Scanner",
    subtitle: "Multi-engine SAST pipeline",
    period: "Jan 2025",
    badge: "Security tooling",
    blurb:
      "Point it at a GitHub repo URL — it clones, scans, explains, and opens ready-to-merge fix PRs.",
    points: [
      "Runs a multi-engine SAST pipeline (Semgrep, Bandit, Gitleaks) flagging 50+ insecure patterns including SQL injection, hardcoded secrets, and unsafe deserialization.",
      "Integrated LLM-powered analysis for plain-English explanations and ready-to-merge pull-request patches — roughly 60% less manual triage.",
      "CVSS-based severity scoring in a React dashboard so teams fix critical findings first; FastAPI background workers bring average scan time under two minutes.",
      "Containerized with Docker and wired to GitHub Actions CI/CD on Render — validated end-to-end across 100+ repositories.",
    ],
    stack: ["Python", "FastAPI", "Semgrep", "Bandit", "Gitleaks", "Docker", "GitHub Actions"],
    metric: { value: "<2 min", label: "avg scan time" },
    accent: "violet",
    preview: "/previews/devsecops.svg",
  },
  {
    name: "Credit Card Fraud Detection",
    subtitle: "Imbalanced-class ML pipeline",
    period: "May 2025",
    badge: "Machine learning",
    blurb:
      "Catching the <1% of transactions that matter, in a 28K-row dataset built for imbalance.",
    points: [
      "Cleaned and explored a 28K-transaction dataset where fraud was under 1%; applied SMOTE to balance the minority class before splitting.",
      "Trained Random Forest and Logistic Regression with 5-fold cross-validation, comparing precision, recall, F1 and ROC-AUC — Random Forest hit 93.5% precision and 0.89 AUC.",
      "Ran feature-importance analysis to prune noisy columns and speed up inference without losing accuracy.",
      "Packaged ingestion, preprocessing, training and evaluation into one reproducible script with auto-generated reports and confusion-matrix plots.",
    ],
    stack: ["Python", "Random Forest", "Logistic Regression", "SMOTE", "scikit-learn"],
    metric: { value: "0.89", label: "ROC-AUC" },
    accent: "amber",
    preview: "/previews/fraud.svg",
  },
  {
    name: "Customer Churn Prediction",
    subtitle: "XGBoost + stakeholder dashboard",
    period: "Mar 2025",
    badge: "Machine learning",
    blurb:
      "Predicting telecom churn and letting non-technical teams simulate retention offers live.",
    points: [
      "Explored 10,000+ telecom records; handled missing values, encoded categoricals, and engineered tenure and usage-ratio features that lifted recall by 8%.",
      "Trained a grid-searched XGBoost classifier to 85% accuracy, surfacing contract type, monthly charges and tenure as the strongest churn drivers.",
      "Built a Streamlit dashboard where stakeholders filter by segment, view churn probabilities, and simulate how discounts or loyalty offers shift outcomes.",
      "Documented the full analysis in a Jupyter notebook comparing baseline vs. tuned performance.",
    ],
    stack: ["Python", "XGBoost", "Streamlit", "Pandas"],
    metric: { value: "85%", label: "accuracy" },
    accent: "mint",
    preview: "/previews/churn.svg",
  },
];

export const leadership = [
  {
    org: "Entrepreneurship Cell (E-Cell), VJTI",
    role: "Chief Marketing Officer",
    period: "Aug 2024 – Apr 2025",
    note: "Led the marketing vertical — planned online/offline outreach for flagship events, grew registrations, and secured strategic brand partnerships.",
    trail: ["Marketing Officer · 2023–24", "Marketing Head · 2022–23"],
  },
  {
    org: "Alumni Association, VJTI",
    role: "Newsletter Head",
    period: "Aug 2024 – Aug 2025",
    note: "Led a 5-member editorial team for the alumni newsletter (2,000+ readers) and coordinated events with 200+ attendees.",
    trail: ["Newsletter Coordinator · 2023–24"],
  },
  {
    org: "Swach VJTI",
    role: "Marketing Head",
    period: "Aug 2024 – Apr 2025",
    note: "Directed sustainability-awareness campaigns across digital and on-ground channels, reaching 1,000+ students campus-wide.",
    trail: [],
  },
  {
    org: "Digital VJTI",
    role: "Sponsorship Head",
    period: "Aug 2023 – Apr 2024",
    note: "Reached out to sponsors, negotiated deals, and managed deliverables to fund the annual tech fest.",
    trail: [],
  },
];

export const education = [
  {
    school: "Veermata Jijabai Technological Institute (VJTI)",
    degree: "B.E., Information Technology",
    period: "2022 – 2026",
    detail: "Expected June 2026 · Mumbai, India",
  },
  {
    school: "Saket College of Arts, Science & Commerce",
    degree: "Higher Secondary (12th, Science)",
    period: "2020 – 2022",
    detail: "Mumbai, India",
  },
];

export const certifications = [
  {
    name: "CompTIA Security+ (SY0-701)",
    status: "Currently pursuing",
    detail: "Threat detection, risk management, network security, and incident response.",
  },
];

// Verified public Spline community scenes (HTTP 200, served from Spline's CDN).
// Swap either value for your own published .splinecode URL anytime.
export const splineScenes = {
  robot: "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode",
  abstract: "https://prod.spline.design/KFonZGtsoUXP-qx7/scene.splinecode",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "leadership", label: "Leadership" },
  { id: "contact", label: "Contact" },
];
