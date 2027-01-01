/**
 * Chunked knowledge for the portfolio assistant.
 *
 * WHY CHUNKS INSTEAD OF ONE BLOCK
 * The previous version sent the entire knowledge base — 24 KB — as context on
 * every single turn. With the same material in front of it every time, the
 * model kept reaching for the same opening facts, so different questions came
 * back with near-identical answers.
 *
 * Now each chunk is scored against the question and only the best few are
 * sent. Different questions retrieve different chunks, so the answers differ
 * because the context differs. It is also ~5 KB per turn instead of 38 KB.
 *
 * Each chunk carries:
 *   id        stable identifier
 *   title     what it covers
 *   keywords  the words a visitor would actually say — these do the matching,
 *             so include synonyms, misspellings and Telugu/Tanglish forms
 *   route     the page to offer, when the visitor wants to go there
 *   text      the material itself, written to be read aloud
 */

export const KNOWLEDGE_CHUNKS = [
  // ───────────────────────────── identity & role
  {
    id: "identity",
    title: "Who he is",
    keywords: [
      "who", "your name", "about you", "about him", "yourself", "introduce",
      "tell me about", "bhagavan", "gopalajosyula", "thenameisbhagavan",
      "ఎవరు", "మీ పేరు", "మీ గురించి", "evaru", "mee peru", "gurinchi",
      "nee gurinchi", "cheppu",
    ],
    route: "/",
    text: `Full name Siva Satya Sai Bhagavan Gopalajosyula; goes by Bhagavan.
Brand TheNameIsBhagavan, site thenameisbhagavan.in.
Based in Vijayawada, Andhra Pradesh, India. Speaks Telugu and English.
Software Engineer and AI/Data Science Trainer. He works at the intersection
of software engineering, artificial intelligence and technical education —
building practical applications, exploring AI architectures, and teaching.`,
  },
  {
    id: "current-role",
    title: "Current job at Data Valley",
    keywords: [
      "job", "work", "role", "employed", "company", "where do you work",
      "data valley", "datavalley", "current", "position", "designation",
      "ఉద్యోగం", "పని", "ఎక్కడ పని", "ekkada pani", "udyogam", "company",
    ],
    route: "/experience",
    text: `Software Engineer and AI/Data Science Trainer at Data Valley
Training, Placements & IT Solutions in Vijayawada, since August 2026.
Development side: application development, backend and APIs, full-stack work,
AI-powered applications, LLM integrations, RAG systems and AI agents, NLP and
computer vision.
Training side: Python and advanced Python, Data Science and ML, Deep Learning,
Generative AI and LLMs, hands-on workshops, college programmes, and mentoring
students through real projects.`,
  },

  // ───────────────────────────── the projects
  {
    id: "dvlabs",
    title: "DV Labs platform",
    keywords: [
      "dv labs", "dvlabs", "dv lab", "capstone", "flagship", "biggest project",
      "main project", "proctoring", "proctor", "assessment", "viva",
      "project hub", "డీవీ ల్యాబ్స్", "dv labs gurinchi",
    ],
    route: "/work/dv-labs-platform",
    text: `DV Labs is an AI-guided capstone-to-career platform at Data Valley,
live in production. Students build real projects through gated stages, defend
them in an AI viva, and finish with verifiable credentials. He owns six
systems in it end to end.
Proctoring: full-screen lock, tab-switch detection, multi-face and gaze
monitoring, head-pitch and eye-lowering against the candidate's own baseline,
and a MediaPipe audio classifier that flags speech only when it correlates
with lip movement — so a noisy room penalises nobody. The server alone issues
warnings and strikes.
Assessment: 600+ questions randomized across six tracks, server-allocated
timers, continuous delta answer sync, tamper-resistant deduplication, Monaco
code questions, scoring that never leaves the server.
AI viva: ten project-specific questions and model answers generated at project
start, then graded one by one against the stored answer. Real marks.
Certificates: QR-verifiable with a public verification API, 65% eligibility,
and an offline vector-canvas fallback.
Project Hub: six gated stages with bilingual video tracks and a one-click
Originality & Authorship report.
Publications: a hand-verified venue catalogue with real deadlines.
Stack: Next.js App Router, React 19, TypeScript, MongoDB Atlas, MediaPipe
Tasks Vision and Audio, GPT-4o-mini, Monaco Editor.`,
  },
  {
    id: "dvlabs-engineering",
    title: "DV Labs engineering standards and performance",
    keywords: [
      "hardest", "challenge", "difficult", "performance", "optimise", "optimize",
      "security", "hardening", "666", "82 kb", "bundle", "fast", "scale",
      "quality", "standards", "testing", "proud", "achievement",
    ],
    route: "/work/dv-labs-platform",
    text: `Standards he holds the platform to: honest results by default — no
random feasibility scores, no fabricated test coverage or references, AI
failures reported rather than hidden.
Security hardening: session and ownership checks across APIs, rate-limited
login, and a 122-check offline security suite wired into the build.
Performance: Project Hub first-load JavaScript cut from 666 KB to 82 KB
through code-splitting, lazily loaded charts and previews, right-sized imagery
and suspended polling in hidden tabs.
Reliability: dual-URI database support with strict environment separation,
guaranteed real-time answer writes, and about 130 verification and benchmark
scripts backing the data model.
The hardest problem was the proctoring audio: detecting genuine speech without
punishing people in noisy rooms, solved by correlating audio with lip
movement rather than trusting loudness.`,
  },
  {
    id: "dheergayush",
    title: "DHEERGAYUSH clinical voice assistant",
    keywords: [
      "dheergayush", "dheergyush", "clinical", "healthcare", "medical", "doctor",
      "avatar", "voice assistant", "lip sync", "bilingual", "tanglish",
      "ధీర్గాయుష్", "health",
    ],
    route: "/work",
    text: `DHEERGAYUSH is a bilingual clinical voice assistant at dheergayush
dot com. A visitor talks to an on-screen 2D doctor avatar in Telugu, English
or Tanglish and gets spoken clinical guidance back.
Three layers. Real-time 2D lip-sync: custom audio-driven facial rigging with
viseme amplitude synchronization, gestures and zero-jank animation through the
Web Audio API on React 19.
The voice loop: multilingual speech recognition feeding GPT-4o-mini with a
Gemini fallback, and SHA-256 cached text-to-speech so repeated phrases replay
instantly instead of being regenerated.
Lexical clinical RAG with emergency safety: retrieval over 70 curated clinical
records, 24 structured FAQs and 48 bilingual audio clips, with deterministic
emergency escalation — urgent symptoms route to a safe response rather than
being answered conversationally.`,
  },
  {
    id: "assessment-platform",
    title: "DV Labs Assessment Platform",
    keywords: [
      "assessment platform", "dv assessments", "exam", "test", "candidate",
      "timer", "scoring", "40 questions", "evaluation",
    ],
    route: "/work/data-valley-assessment-platform",
    text: `The candidate-facing evaluation app for Data Valley: 40 structured
technical challenges with a synchronized countdown timer.
Candidate authentication with HTTP-only cookies and bcrypt hashing binds
identity to the active test instance. Idempotent background delta auto-sync
means a refresh loses nothing. Scoring is fully server-side with zero
client-side computation. Integrity telemetry covers session focus tracking,
window blur logging and UUID idempotency keys.
Stack: Next.js App Router, React 19, TypeScript, MongoDB Atlas, JWT, bcrypt.
Live at dv-assesments dot vercel dot app.`,
  },
  {
    id: "careeros",
    title: "CareerOS",
    keywords: ["careeros", "career os", "resume parser", "skill gap", "ats", "career"],
    route: "/work/careeros",
    text: `CareerOS is a career intelligence system that parses resumes, maps
skills against real job requirements and computes trajectory recommendations.
He built it alone — React frontend, modular FastAPI backend, an ATS keyword
extraction engine, GitHub commit-velocity analysis, and deterministic
trajectory scoring rather than opaque guesses.
Stack: React, FastAPI, Python, Pandas, Scikit-learn, Gemini, MongoDB.
Still in active iteration.`,
  },
  {
    id: "veritas",
    title: "VERITAS credibility engine",
    keywords: ["veritas", "credibility", "fake news", "explainable", "nlp", "claim", "fact check"],
    route: "/work/veritas",
    text: `VERITAS is an explainable NLP engine that evaluates textual
credibility — it extracts claims, traces source evidence and gives confidence
scores. He trained Scikit-learn TF-IDF plus Logistic Regression pipelines,
deliberately choosing transparent linear models over black-box approximations
so every score can be explained. Flask inference service, React visualization
canvas.`,
  },
  {
    id: "auraos",
    title: "AuraOS workspace",
    keywords: ["auraos", "aura os", "memory", "conversational", "workspace", "context"],
    route: "/work/auraos",
    text: `AuraOS is a context-aware conversational AI workspace and memory
canvas — a personal intelligence operating system. React workspace interface,
stateful conversation memory, custom prompt engineering, and a secure
stateless Flask proxy bridge that encapsulates the Gemini API key so it never
reaches the browser.`,
  },
  {
    id: "voltdrive",
    title: "VoltDrive 3D showroom",
    keywords: ["voltdrive", "volt drive", "3d", "car", "vehicle", "ev", "animation", "showroom"],
    route: "/work/voltdrive",
    text: `VoltDrive is a high-performance interactive 3D electric-vehicle
showroom and telemetry interface. 60fps hardware-accelerated animation,
spring-based interaction choreography, configuration state panels, telemetry
gauges with SVG dynamics and GSAP scroll-camera work.
Stack: React, Framer Motion, Tailwind CSS, SVG. Completed.`,
  },
  {
    id: "other-projects",
    title: "AgriVision, ATS Resume Builder and earlier work",
    keywords: [
      "agrivision", "agri", "crop", "plant disease", "leaf", "cnn",
      "ats resume", "resume builder", "mern", "heart disease", "smart leave",
      "earlier", "older projects", "first project",
    ],
    route: "/work",
    text: `AgriVision AI turns a crop leaf image into an explainable diagnosis
across multiple crops, returning confidence and treatment — a CNN trained on
plant disease datasets, wrapped in a Flask API.
ATS Resume Builder is a MERN application optimizing resumes against Applicant
Tracking System filters, with algorithmic keyword analysis and structured PDF
generation.
Earlier: Heart Disease Prediction, a Scikit-learn diagnostic pipeline served
through Flask; and Smart Leave, a Microsoft Power Platform workflow automating
multi-day leave approval chains.`,
  },

  {
    id: "projects-overview",
    title: "All his projects at a glance",
    keywords: [
      "projects", "project", "built", "build", "made", "portfolio", "apps",
      "applications", "systems", "shipped", "what have you built", "your work",
      "ప్రాజెక్టులు", "ప్రాజెక్ట్", "projectulu", "prajektulu", "ఏమి చేశారు",
      "emi chesaru", "pani", "nirminchanu",
    ],
    route: "/work",
    text: `Nine shipped projects. The flagships are DV Labs, an AI-guided
capstone platform live in production at Data Valley, and DHEERGAYUSH, a
bilingual clinical voice assistant with a lip-synced doctor avatar.
Alongside those: the DV Labs Assessment Platform, CareerOS for career
intelligence, VERITAS for explainable credibility analysis, AuraOS as a
conversational memory workspace, VoltDrive as an interactive 3D vehicle
showroom, AgriVision AI for crop disease diagnosis, and an ATS Resume Builder.
Ask about any one of them for how it was built.`,
  },

  // ───────────────────────────── teaching
  {
    id: "workshops",
    title: "Workshops and campus teaching",
    keywords: [
      "workshop", "teaching", "teach", "students", "college", "campus", "trainer",
      "training", "seminar", "talk", "pbr vits", "kavali", "pace", "ongole",
      "iqac", "resource person", "వర్క్‌షాప్", "బోధన", "workshop cheyagalara",
    ],
    route: "/experience",
    text: `At PBR VITS Kavali he ran a three-day workshop on Prompt Engineering
and Generative AI Tools, 22 to 24 December 2026, as invited Resource Person for
the AI & ML department. Day one covered prompt foundations — tokens, context
windows, system framing. Day two structured prompting patterns: few-shot
conditioning, chain-of-thought decomposition, output contracts, controlling
hallucination. Day three generative AI tooling in practice. Recognised with an
official IQAC Letter of Appreciation.
Earlier at the same college, an invited talk on AI Innovation and Startup
Opportunities, 10 October 2026, also recognised with an IQAC letter.
At PACE Ongole, a one-week hands-on Generative AI and Prompt Engineering
workshop for 150 to 300-plus engineering students.
At Data Valley, ongoing cohorts in Python, Data Science, ML, Deep Learning,
NLP, RAG and Generative AI — taught project-first with live coding and review.`,
  },

  // ───────────────────────────── background
  {
    id: "education",
    title: "Education",
    keywords: [
      "education", "degree", "college", "university", "btech", "b.tech", "study",
      "studied", "cgpa", "marks", "graduate", "graduating", "school", "jntu",
      "ramachandra", "చదువు", "డిగ్రీ", "chaduvu", "degree",
    ],
    route: "/academic-archive",
    text: `B.Tech in Artificial Intelligence and Data Science at Ramachandra
College of Engineering, Eluru, affiliated to JNTU Kakinada, 2022 to 2026.
CGPA 7.5 out of 10 — official record 7.57, First Class with Distinction.
Graduating 2026. Coursework spans Machine Learning, Deep Learning, Data Mining
and Warehousing, Python and Java, Computer Networks, Database Systems and
Cloud Computing.
Intermediate MPC at Sri Vidya Junior College, Gudivada, 78 percent.
Class X at Montessori High School, Gudivada, 95 percent distinction, including
98 out of 100 in Mathematics.`,
  },
  {
    id: "internships",
    title: "Internships",
    keywords: [
      "internship", "intern", "studyowl", "blackbucks", "smartbridge", "helson",
      "experience before", "previous", "past work",
    ],
    route: "/experience",
    text: `Four internships across 2024 and 2025.
StudyOwl Education, Software Development Intern, January to April 2025 — REST
APIs, authentication modules and backend services in Node.js, Express and
MongoDB.
Blackbucks, Machine Learning Intern, remote, May to June 2024 — Python data
preprocessing, cleaning and feature engineering with Pandas, NumPy and
Scikit-learn.
SmartBridge, Software Engineering Intern, 2024 — CNN computer vision models in
TensorFlow and Keras served through Flask.
Helson, Enterprise Automation Intern, 2024 — multi-step workflow systems with
Microsoft PowerApps and Power Automate.`,
  },
  {
    id: "skills",
    title: "Technical skills and stack",
    keywords: [
      "skills", "stack", "technologies", "tech", "languages", "python", "react",
      "javascript", "typescript", "java", "sql", "framework", "tools", "know",
      "proficient", "నైపుణ్యాలు", "technologies telusa",
    ],
    route: "/ecosystem",
    text: `Languages: Python, JavaScript, TypeScript, Java, SQL, C.
Frontend: React 19, Next.js App Router, Tailwind CSS, Framer Motion, GSAP.
Backend: FastAPI, Flask, Django, Node.js, Express, REST APIs.
AI and data: Machine Learning, Deep Learning, NLP, Computer Vision, LLMs,
Prompt Engineering, RAG, embeddings, vector databases, agentic AI, tool
calling, structured output, MLOps.
Data stack: Pandas, NumPy, Scikit-learn, TensorFlow, Keras, OpenCV.
Databases: MongoDB Atlas, SQL.
Cloud and tooling: AWS, Azure, Vercel, Git, GitHub Actions, CI/CD, MediaPipe,
Monaco Editor.
The Ecosystem page maps each area to the projects where it was actually used.`,
  },
  {
    id: "certifications",
    title: "Certifications",
    keywords: [
      "certificate", "certification", "certified", "credentials", "course",
      "aws", "google", "ibm", "infosys", "microsoft", "geeksforgeeks",
      "data valley", "datavalley", "verify", "verified", "mern", "flutter",
      "iot", "vlsi", "cyber security", "full stack", "agentic",
      "సర్టిఫికెట్",
    ],
    route: "/credentials",
    text: `43 certifications in total.
Official Data Valley certifications (13, issued Dec 2026 – Jan 2027), each a
timed 90-question assessment with a certificate number that can be verified
publicly on labs.datavalley.ai or by scanning its QR code: Generative AI,
Prompt Engineering & Agentic Systems; AI Masterclass: Tools, Workflows &
Agents; Data Science & AI Mastery; Python for Engineers & AI; Python Full
Stack; Java Full Stack; MERN Stack; Mastering Core Java & Enterprise Backend;
Flutter Mobile App Development; Cyber Security & Ethical Hacking; IoT & Smart
Devices Engineering; VLSI Design & Embedded Systems; and Professional
Communication & Workplace Fluency.
AI and Data Science: Generative AI with Gemini from Google, The Art of Prompt
Writing from Microsoft, Deep Learning with Python from LinkedIn, Generative AI
from Google Cloud, Artificial Intelligence and Large Language Models and
Prompt Engineering from IBM, Gemini Academy faculty and student tracks, and
Data Science, Python Data Science, ML with Python and MLOps from Infosys.
Cloud and DevOps: AWS Cloud Foundations, Azure Cloud, DevOps.
Software engineering: Full Stack Development from GeeksforGeeks, Practical
GitHub Actions, Django Web Development, ServiceNow.
Languages and Agile: Java, Python, Master Python, JavaScript, C for Everyone
from UCSC, and Agile Methodology.`,
  },

  // ───────────────────────────── the person
  {
    id: "current-focus",
    title: "What he is working on and learning right now",
    keywords: [
      "right now", "currently", "these days", "learning", "studying", "exploring",
      "next", "latest", "new", "nowadays", "reading", "obsessed", "interested in",
      "ఇప్పుడు", "ippudu", "present",
    ],
    route: "/signal",
    text: `Building: CareerOS and VoltDrive.
Exploring: agentic AI and stateless bridging.
Studying: explainable AI and system design.
Writing: the Engineering Journal.
Thinking about: context, memory and transparency.
His current preoccupation is memory. A conversational system becomes far more
capable when it remembers context, but memory brings retrieval, relevance,
staleness and user control with it. In AuraOS the tension is between stateless
execution for speed and stateful graphs for intelligence.`,
  },
  {
    id: "philosophy",
    title: "Engineering philosophy and beliefs",
    keywords: [
      "philosophy", "believe", "opinion", "approach", "think about", "principle",
      "vision", "values", "why", "how do you build", "standard", "view",
    ],
    route: "/vision",
    text: `His working principles.
Good software eliminates unnecessary operational and cognitive complexity
instead of surfacing raw mechanics.
Intelligence should trace its evidence clearly so people understand why an
output happened — which is why VERITAS uses transparent linear models rather
than black boxes.
Raw data is unusable until it is normalised, indexed and stripped of noise.
Systems only reason accurately when memory and context persist across
interactions instead of resetting every turn.
LLMs become trustworthy only inside engineering boundaries — fallback routing,
cached synthesis, explainable tracing.
Intelligence stops being a demo when it accelerates real work.
The final measure of engineering is what students, doctors or engineers can
now do faster and more confidently than before.
The Vision page lays this out as a ladder: Information, Understanding,
Intelligence, Capability, Human Potential — with four standards: reduce
friction, create clarity, extend capability, respect agency.`,
  },
  {
    id: "personal",
    title: "Life outside work",
    keywords: [
      "hobby", "hobbies", "free time", "outside work", "personal", "music",
      "coffee", "gaming", "movies", "cinema", "fitness", "photography",
      "hackathon", "fun", "interests", "అభిరుచులు",
    ],
    route: "/",
    text: `Music production — curating focus playlists and exploring sound
engineering, used as a coding catalyst. Ambient for coding, lo-fi for
planning, electronic for debugging.
Coffee — morning espresso, afternoon cold brew, evening pour-over, built up
for long builds and hackathon sprints.
Strategic gaming for decision-making and reflexes. Cinema and storytelling,
analysing cinematography and narrative structure, which feeds his interface
thinking. Fitness and discipline. Photography — composition, lighting and
visual balance.
He has won three hackathons.`,
  },
  {
    id: "journal",
    title: "Engineering journal and writing",
    keywords: [
      "journal", "blog", "article", "writing", "write", "posts", "essays", "read",
    ],
    route: "/journal",
    text: `Around forty published pieces in the Engineering Journal. The main
threads are engineering philosophy, industry analysis, future systems, system
design, security, UX and design, and frontend engineering. Pieces include
A Personal Engineering Philosophy, The Danger of Default Frameworks, The Rise
of the Multi-Disciplinary Engineer, Designing for Trust in Autonomous Systems,
and Engineering for the 2030s.`,
  },

  // ───────────────────────────── practical
  {
    id: "hiring",
    title: "Working together, hiring and contact",
    keywords: [
      "hire", "hiring", "available", "availability", "freelance", "contract",
      "work with", "collaborate", "project for us", "contact", "reach", "email",
      "linkedin", "github", "connect", "relocate", "remote", "rates", "team",
      "opportunity", "job offer", "కాంటాక్ట్", "contact cheyali",
    ],
    route: "/connect",
    text: `Enquiries about working together are welcome — hiring, freelance,
collaboration, or a workshop for a college or company.
Reach him by email at thenameisbhagavan at gmail dot com, or through the
Connect page. He is on LinkedIn, GitHub, Instagram and X, all under the handle
TheNameIsBhagavan. GitHub is github dot com slash thenameisbhagavan.
The résumé is on the Resume page and can be downloaded.
Availability, notice period, rates and location arrangements are not recorded
here — those are worth settling in a direct conversation.`,
  },
  {
    id: "experience-length",
    title: "How much experience he has, and his limits",
    keywords: [
      "how many years", "experience", "how long", "senior", "junior", "fresher",
      "weak", "weakness", "not good at", "limitations", "gaps", "improve",
      "ఎన్ని సంవత్సరాలు",
    ],
    route: "/experience",
    text: `Professionally at Data Valley since August 2026, graduating in 2026,
with four internships across 2024 and 2025 before that, and nine shipped
projects. The case rests on what shipped rather than the number of years.
Honest about the limits: he is early in his career, so this is about a year of
deep production work rather than many years of breadth. His depth is in
Python, AI systems and full-stack web — not mobile, games or embedded. He has
not worked in regulated domains such as fintech or healthcare compliance. Most
of his scale experience is cohort-sized rather than millions of users.`,
  },
  {
    id: "site-pages",
    title: "Pages on this site",
    keywords: [
      "site", "website", "page", "pages", "navigate", "where can i",
      "section", "menu", "chupinchu", "open chey",
    ],
    route: "/",
    text: `The site has: Overview, the home page. Work, with every project and
detailed case studies. Experience, covering roles, workshops and internships.
Credentials, holding the certificates. Academic Archive, with semester grade
cards and school records. Resume, downloadable. Ecosystem, the technology
stack in depth. Innovation, the innovation journey. Vision, where he is
heading. Journal, the engineering writing. Signal, current updates. And
Connect, the contact page.`,
  },
];

/** Every route a chunk may send someone to. The client validates against it. */
export const ASSISTANT_ROUTES = [
  "/",
  "/work",
  "/work/dv-labs-platform",
  "/work/data-valley-assessment-platform",
  "/work/careeros",
  "/work/auraos",
  "/work/veritas",
  "/work/voltdrive",
  "/experience",
  "/credentials",
  "/academic-archive",
  "/resume",
  "/ecosystem",
  "/innovation",
  "/vision",
  "/journal",
  "/signal",
  "/connect",
];
