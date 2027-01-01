// ============================================================================
// DATA VALLEY — OFFICIAL ASSESSMENT CERTIFICATES
// Single source of truth for every surface that presents these credentials
// (Home, Credentials page, Resume, SEO structured data, voice assistant).
// Every record carries its certificate number and the issuer's public
// verification URL (decoded from the QR code printed on each certificate).
// ============================================================================

import pythonAiImg from "../assets/credentials/datavalley/dv-python-engineers-ai.webp";
import pythonAiThumb from "../assets/credentials/datavalley/dv-python-engineers-ai-thumb.webp";
import coreJavaImg from "../assets/credentials/datavalley/dv-core-java-enterprise.webp";
import coreJavaThumb from "../assets/credentials/datavalley/dv-core-java-enterprise-thumb.webp";
import dataScienceImg from "../assets/credentials/datavalley/dv-data-science-ai.webp";
import dataScienceThumb from "../assets/credentials/datavalley/dv-data-science-ai-thumb.webp";
import aiMasterclassImg from "../assets/credentials/datavalley/dv-ai-masterclass-agents.webp";
import aiMasterclassThumb from "../assets/credentials/datavalley/dv-ai-masterclass-agents-thumb.webp";
import genAiImg from "../assets/credentials/datavalley/dv-genai-agentic-systems.webp";
import genAiThumb from "../assets/credentials/datavalley/dv-genai-agentic-systems-thumb.webp";
import pythonFsImg from "../assets/credentials/datavalley/dv-python-full-stack.webp";
import pythonFsThumb from "../assets/credentials/datavalley/dv-python-full-stack-thumb.webp";
import javaFsImg from "../assets/credentials/datavalley/dv-java-full-stack.webp";
import javaFsThumb from "../assets/credentials/datavalley/dv-java-full-stack-thumb.webp";
import mernImg from "../assets/credentials/datavalley/dv-mern-stack.webp";
import mernThumb from "../assets/credentials/datavalley/dv-mern-stack-thumb.webp";
import flutterImg from "../assets/credentials/datavalley/dv-flutter-mobile.webp";
import flutterThumb from "../assets/credentials/datavalley/dv-flutter-mobile-thumb.webp";
import iotImg from "../assets/credentials/datavalley/dv-iot-smart-devices.webp";
import iotThumb from "../assets/credentials/datavalley/dv-iot-smart-devices-thumb.webp";
import vlsiImg from "../assets/credentials/datavalley/dv-vlsi-embedded.webp";
import vlsiThumb from "../assets/credentials/datavalley/dv-vlsi-embedded-thumb.webp";
import cyberImg from "../assets/credentials/datavalley/dv-cyber-security.webp";
import cyberThumb from "../assets/credentials/datavalley/dv-cyber-security-thumb.webp";
import commImg from "../assets/credentials/datavalley/dv-professional-communication.webp";
import commThumb from "../assets/credentials/datavalley/dv-professional-communication-thumb.webp";

export const DV_VERIFY_BASE = "https://labs.datavalley.ai/verify/certificate/";

export const DV_ISSUER = {
  name: "Data Valley",
  legalName: "Datavalley — IT Solutions | Trainings | Placements",
  url: "https://www.datavalley.ai",
  verifyPortal: "https://labs.datavalley.ai",
  signatory: "Pavan Chalamalasetti, CEO",
  accreditations: [
    { id: "msme", label: "MSME Registered", sub: "Ministry of MSME, Govt. of India" },
    { id: "iso", label: "ISO 9001:2015", sub: "Certified Company" },
    { id: "qm", label: "Quality Management", sub: "Certified" },
  ],
};

export const DV_TRACKS = [
  { id: "ai", label: "AI & Data", short: "AI & Data" },
  { id: "engineering", label: "Full-Stack & Backend", short: "Full-Stack" },
  { id: "systems", label: "Systems & Security", short: "Systems" },
  { id: "professional", label: "Professional Skills", short: "Professional" },
];

const cert = (c) => ({
  durationMin: 110,
  questions: 90,
  score: 68,
  outOf: 90,
  percent: 75,
  band: "Better",
  format: "MCQ Assessment",
  verifyUrl: `${DV_VERIFY_BASE}${c.certNo}`,
  ...c,
});

// Ordered for presentation: flagship AI first, then engineering breadth.
export const DV_CERTIFICATES = [
  cert({
    slug: "genai-agentic-systems",
    title: "Generative AI, Prompt Engineering & Agentic Systems",
    short: "Generative AI & Agentic Systems",
    track: "ai",
    certNo: "DVL-2026-GENA-42278A3AA3",
    issued: "2026-12-21",
    issuedLabel: "21 Dec 2026",
    summary:
      "Multi-turn reasoning, autonomous agent decision loops, vector RAG retrieval, and production deployment.",
    skills: [
      "Multi-Turn In-Context Reasoning",
      "Chain-of-Thought & Tree-of-Thought",
      "Autonomous Decision Making & Reflection",
      "Dynamic Memory & Conversation Buffer",
      "Agent Tool Selection & Routing",
      "Production Vector DB Search & Retrieval",
      "System Instructions & Behavioral Alignment",
      "Human-in-the-Loop Safeguards",
      "High-Throughput Token Economics",
      "Production Agent Evaluation Benchmarks",
    ],
    img: genAiImg,
    thumb: genAiThumb,
    featured: true,
  }),
  cert({
    slug: "ai-masterclass-agents",
    title: "AI Masterclass: Tools, Workflows & Agents",
    short: "AI Masterclass: Tools & Agents",
    track: "ai",
    certNo: "DVL-2026-AI-M-47CF828B8F",
    issued: "2026-12-21",
    issuedLabel: "21 Dec 2026",
    summary:
      "Prompt engineering, tool calling, LangGraph stateful workflows, and autonomous multi-agent systems.",
    skills: [
      "Advanced LLM Prompt Engineering",
      "Autonomous Agent Execution Loops",
      "Tool Calling & Function Interop",
      "Stateful Multi-Agent Workflows (LangGraph)",
      "Grounded RAG & Vector Embeddings",
      "Context Window Optimization & Chunking",
      "Structured JSON Outputs & Schemas",
      "Enterprise Multimodal Analysis",
      "AI Governance, Safety & Guardrails",
      "Scalable Agentic Automation Pipelines",
    ],
    img: aiMasterclassImg,
    thumb: aiMasterclassThumb,
    featured: true,
  }),
  cert({
    slug: "data-science-ai",
    title: "Data Science & Artificial Intelligence Mastery",
    short: "Data Science & AI Mastery",
    track: "ai",
    certNo: "DVL-2026-DATA-7E107374FD",
    issued: "2026-12-21",
    issuedLabel: "21 Dec 2026",
    summary:
      "Statistical inference, feature engineering, machine learning pipelines, and deep neural networks.",
    skills: [
      "Exploratory Data Analysis & Feature Engineering",
      "Statistical Inference & Hypothesis Testing",
      "Supervised Classification & Regression",
      "Unsupervised Clustering & Dimensionality",
      "Scikit-Learn Pipelines & Cross-Validation",
      "Deep Learning Architectures (CNN/RNN)",
      "Natural Language Processing (NLP)",
      "Model Evaluation Metrics (ROC/AUC/F1)",
      "Time Series Forecasting",
      "Production ML Deployment & Monitoring",
    ],
    img: dataScienceImg,
    thumb: dataScienceThumb,
    featured: true,
  }),
  cert({
    slug: "python-engineers-ai",
    title: "Python for Engineers & Artificial Intelligence",
    short: "Python for Engineers & AI",
    track: "ai",
    certNo: "DVL-2026-PYTH-4B940A0E3D",
    issued: "2026-12-21",
    issuedLabel: "21 Dec 2026",
    summary:
      "Python syntax, object-oriented programming, NumPy arrays, and algorithmic logic.",
    skills: [
      "Object-Oriented Programming (OOP)",
      "Python Data Structures & Collections",
      "NumPy & Vectorized Computation",
      "Algorithmic Logic & Recursion",
      "Exception Handling & Resilient I/O",
      "Functional Paradigms & Itertools",
      "Asynchronous & Multithreaded Logic",
      "Regular Expressions & Text Parsing",
      "Modular Architecture & Packages",
      "Memory Internals & Optimization",
    ],
    img: pythonAiImg,
    thumb: pythonAiThumb,
  }),
  cert({
    slug: "python-full-stack",
    title: "Python Full Stack Development",
    short: "Python Full Stack",
    track: "engineering",
    certNo: "DVL-2026-PYTH-4EB19DDEBA",
    issued: "2026-12-31",
    issuedLabel: "31 Dec 2026",
    summary:
      "Front-end engineering, Django & FastAPI services, REST API design, relational databases, and production deployment.",
    skills: [
      "HTML5, CSS3 & Responsive Layouts",
      "JavaScript ES6+, DOM & Async Logic",
      "Django Models, ORM & Migrations",
      "Django Views, Forms, Auth & Sessions",
      "FastAPI, Pydantic & Async Endpoints",
      "REST API Design, Versioning & Pagination",
      "SQL Schema Design & Query Optimization",
      "Automated Testing, Logging & Code Quality",
      "Docker, CI/CD & Release Pipelines",
      "Web Security, OWASP Controls & Caching",
    ],
    img: pythonFsImg,
    thumb: pythonFsThumb,
    featured: true,
  }),
  cert({
    slug: "java-full-stack",
    title: "Java Full Stack Development",
    short: "Java Full Stack",
    track: "engineering",
    certNo: "DVL-2026-JAVA-F553E36A0F",
    issued: "2026-12-31",
    issuedLabel: "31 Dec 2026",
    summary:
      "React front-end engineering, Spring Boot services, Spring Data JPA, REST API architecture, and Spring Security.",
    skills: [
      "HTML5, CSS3 & Responsive Front-End",
      "JavaScript ES6+, React Components & Hooks",
      "Core Java Collections, Generics & Streams",
      "Servlets, JSP & Web Container Lifecycle",
      "Spring Core IoC & Dependency Injection",
      "Spring Boot Auto-Configuration & Actuator",
      "Spring Data JPA, Hibernate & Transactions",
      "Spring MVC REST APIs & Exception Handling",
      "Spring Security, JWT & OAuth2",
      "Maven/Gradle, JUnit, Mockito & Docker",
    ],
    img: javaFsImg,
    thumb: javaFsThumb,
  }),
  cert({
    slug: "mern-stack",
    title: "MERN Stack Development",
    short: "MERN Stack",
    track: "engineering",
    certNo: "DVL-2027-MERN-8D7DFEF2DF",
    issued: "2027-01-01",
    issuedLabel: "01 Jan 2027",
    summary:
      "React front-end engineering, Node.js & Express services, MongoDB data modelling, API security, and cloud deployment.",
    skills: [
      "HTML5, CSS3 & Responsive Layouts",
      "Modern JavaScript, Promises & Async/Await",
      "React Components, JSX, Props & State",
      "React Hooks, Context & Redux Toolkit",
      "React Router, Forms & Data Fetching",
      "Node.js Event Loop, Modules & Streams",
      "Express Routing, Middleware & REST APIs",
      "MongoDB, Mongoose Schemas & Aggregation",
      "JWT Auth, CORS & Node Security",
      "Jest, Supertest, Docker & CI/CD",
    ],
    img: mernImg,
    thumb: mernThumb,
  }),
  cert({
    slug: "core-java-enterprise",
    title: "Mastering Core Java & Enterprise Backend",
    short: "Core Java & Enterprise Backend",
    track: "engineering",
    certNo: "DVL-2026-JAVA-4FBCC9F37D",
    issued: "2026-12-21",
    issuedLabel: "21 Dec 2026",
    summary:
      "Java OOP architecture, JVM internals, multithreading, the Collections Framework, and enterprise REST APIs.",
    skills: [
      "Java Enterprise OOP Architecture",
      "JVM Memory Internals & Garbage Collection",
      "Collections Framework & Generics",
      "Multithreading & Concurrency Utilities",
      "Java 8+ Streams & Functional Interfaces",
      "Exception Architecture & Diagnostics",
      "IO/NIO File Systems & Serialization",
      "RESTful Services & HTTP Interop",
      "Design Patterns & SOLID Principles",
      "Enterprise Security & Class Loading",
    ],
    img: coreJavaImg,
    thumb: coreJavaThumb,
  }),
  cert({
    slug: "flutter-mobile",
    title: "Flutter Mobile App Development",
    short: "Flutter Mobile Apps",
    track: "engineering",
    certNo: "DVL-2026-FLUT-B5621665B7",
    issued: "2026-12-31",
    issuedLabel: "31 Dec 2026",
    summary:
      "Dart, Flutter widgets & layout, state management, REST & Firebase integration, testing, and cross-platform delivery.",
    skills: [
      "Dart Types, Null Safety & OOP",
      "Futures, Async/Await, Streams & Isolates",
      "Widget Lifecycle, Keys & BuildContext",
      "Responsive Layouts, Constraints & Slivers",
      "Provider, Riverpod & BLoC State",
      "Navigation, go_router & Deep Linking",
      "REST Integration, Dio & JSON Serialization",
      "Local Storage, Firebase Auth & Firestore",
      "Platform Channels, Permissions & Plugins",
      "Widget Testing, Profiling & Store Release",
    ],
    img: flutterImg,
    thumb: flutterThumb,
  }),
  cert({
    slug: "cyber-security",
    title: "Cyber Security & Ethical Hacking",
    short: "Cyber Security & Ethical Hacking",
    track: "systems",
    certNo: "DVL-2027-CYBE-DC833ED7D4",
    issued: "2027-01-01",
    issuedLabel: "01 Jan 2027",
    summary:
      "Network & web application security, cryptography, ethical hacking & penetration testing, threat intelligence, and security operations.",
    skills: [
      "Security Foundations, Risk & Frameworks",
      "TCP/IP, DNS & Packet Analysis",
      "Cryptography, PKI & TLS",
      "Firewalls, IDS/IPS, VPN & Zero Trust",
      "OWASP Top 10 & Secure Coding",
      "Reconnaissance & Penetration Testing",
      "System Hardening, IAM & MFA",
      "Malware Analysis & MITRE ATT&CK",
      "SIEM, Incident Response & Forensics",
      "Cloud Security, Secrets & DevSecOps",
    ],
    img: cyberImg,
    thumb: cyberThumb,
  }),
  cert({
    slug: "iot-smart-devices",
    title: "IoT & Smart Devices Engineering",
    short: "IoT & Smart Devices",
    track: "systems",
    certNo: "DVL-2027-IOT--AAB241C546",
    issued: "2027-01-01",
    issuedLabel: "01 Jan 2027",
    summary:
      "Sensors & microcontrollers, IoT protocols, edge computing, IoT cloud platforms, and connected-device security.",
    skills: [
      "IoT Architecture: Device, Edge & Cloud",
      "Sensor Interfacing, ADC & Calibration",
      "Arduino, ESP32 & Raspberry Pi",
      "UART, I2C, SPI, BLE & Zigbee",
      "MQTT, CoAP & Real-Time Messaging",
      "LoRaWAN, NB-IoT & LPWAN Trade-offs",
      "Edge Analytics & TinyML Fundamentals",
      "AWS IoT, Azure IoT Hub & Device Twins",
      "Device Identity, TLS, Secure Boot & OTA",
      "Power Budgeting, Sleep Modes & Reliability",
    ],
    img: iotImg,
    thumb: iotThumb,
  }),
  cert({
    slug: "vlsi-embedded",
    title: "VLSI Design & Embedded Systems",
    short: "VLSI & Embedded Systems",
    track: "systems",
    certNo: "DVL-2026-VLSI-17C8F790EC",
    issued: "2026-12-31",
    issuedLabel: "31 Dec 2026",
    summary:
      "Digital logic & Verilog RTL design, static timing analysis, CMOS circuits, ASIC/FPGA flows, and embedded microcontroller systems.",
    skills: [
      "Boolean Algebra & Combinational Logic",
      "Sequential Logic, Counters & FSM Design",
      "Verilog HDL Modelling & Testbenches",
      "RTL Verification, Assertions & Coverage",
      "Static Timing Analysis & Timing Closure",
      "CMOS Circuits, Power & Device Scaling",
      "ASIC Synthesis, P&R & FPGA Architecture",
      "ARM Cortex-M, Interrupts & Timers",
      "Embedded C, GPIO, UART, SPI & I2C",
      "RTOS Scheduling, DMA & Low-Power Modes",
    ],
    img: vlsiImg,
    thumb: vlsiThumb,
  }),
  cert({
    slug: "professional-communication",
    title: "Professional Communication & Workplace Fluency",
    short: "Professional Communication",
    track: "professional",
    certNo: "DVL-2026-COMM-5A34CDF323",
    issued: "2026-12-21",
    issuedLabel: "21 Dec 2026",
    durationMin: 90,
    summary:
      "Verbal clarity, corporate correspondence, active listening, and cross-functional collaboration.",
    skills: [
      "Executive Verbal Clarity & Tone Control",
      "Cross-Functional Corporate Correspondence",
      "Active Listening & Stakeholder Empathy",
      "Conflict De-escalation & Resolution",
      "Persuasive Presentation Architecture",
      "Technical Communication for Non-Tech",
      "Intercultural & Global Workplace Fluency",
      "Email Etiquette & Async Collaboration",
      "Negotiation & Consensus Building",
      "Professional Meeting Facilitation",
    ],
    img: commImg,
    thumb: commThumb,
  }),
];

const totalMinutes = DV_CERTIFICATES.reduce((sum, c) => sum + c.durationMin, 0);

export const DV_STATS = {
  count: DV_CERTIFICATES.length,
  questions: DV_CERTIFICATES.reduce((sum, c) => sum + c.questions, 0),
  hours: Math.round((totalMinutes / 60) * 10) / 10,
  skills: DV_CERTIFICATES.reduce((sum, c) => sum + c.skills.length, 0),
  tracks: DV_TRACKS.length,
  latestIssuedLabel: "01 Jan 2027",
};

export const dvTrackLabel = (trackId) =>
  DV_TRACKS.find((t) => t.id === trackId)?.label ?? "";

// schema.org EducationalOccupationalCredential entries for JSON-LD (SEO).
export const dvCredentialSchema = () =>
  DV_CERTIFICATES.map((c) => ({
    "@type": "EducationalOccupationalCredential",
    "@id": c.verifyUrl,
    name: c.title,
    credentialCategory: "certificate",
    identifier: c.certNo,
    dateCreated: c.issued,
    url: c.verifyUrl,
    description: c.summary,
    competencyRequired: c.skills,
    recognizedBy: {
      "@type": "Organization",
      name: DV_ISSUER.legalName,
      url: DV_ISSUER.url,
    },
  }));
