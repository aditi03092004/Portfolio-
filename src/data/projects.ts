export interface ArchitectureNode {
  title: string;
  subtitle?: string;
  tag?: "Implemented" | "Proposed" | "Core";
}

export interface ArchitectureLayer {
  layerName: string;
  nodes: ArchitectureNode[];
}

export interface ProjectDetail {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  statusLabel: string;
  summary: string;
  problemStatement: string;
  proposedSolution: string;
  implementedFeatures: string[];
  proposedFeatures?: string[];
  architectureHighlights: string[];
  architectureDiagram: ArchitectureLayer[];
  myContributions: string[];
  contributionsEditableNote?: string;
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
  metricsLabel?: string;
  screenshots: {
    caption: string;
    imageUrl: string | null;
  }[];
}

/**
 * EDITABLE PROJECTS DATA
 * Add a new object to this array to automatically generate a new project card
 * and a dedicated `/projects/<slug>` detail page with its architecture diagram.
 */
export const projectsData: ProjectDetail[] = [
  {
    slug: "smart-admission-erp",
    title: "Smart Admission ERP System",
    subtitle: "College Admission Management & Automation Platform",
    category: "Full-Stack Web & Database System",
    statusLabel: "Live • 400+ Users",
    summary:
      "A comprehensive college admission management and automation platform featuring multi-role workflows, document validation, eligibility verification, marks calculation, and PostgreSQL-backed academic dashboards.",
    problemStatement:
      "Traditional college admission processes rely heavily on manual paperwork, scattered spreadsheets, and repetitive document checks, creating bottlenecks in eligibility verification, academic marks calculation, seat allocation, and administrative reporting.",
    proposedSolution:
      "A centralized web-based ERP platform that digitizes the entire admission lifecycle—from online student applications and document uploads to multi-tier verification, automated marks calculation, and seat allocation workflows.",
    implementedFeatures: [
      "Online admission application submission portal",
      "Document uploads, processing, and validation pipeline",
      "Role-based workflows for Students, Administrators, Admission Officers, and Super-Admins",
      "Eligibility verification and academic marks calculation",
      "Admission management and seat allocation workflow",
      "Academic dashboards backed by PostgreSQL database architecture",
    ],
    architectureHighlights: [
      "PostgreSQL relational schema designed for multi-role admission records and auditability",
      "Structured role-based access separation (Student, Admission Officer, Admin, Super-Admin)",
      "Deployed on Cloudflare Pages and used by more than 400 users",
    ],
    architectureDiagram: [
      {
        layerName: "1. Role-Based Client Portals",
        nodes: [
          { title: "Student Portal", subtitle: "Applications & Uploads", tag: "Implemented" },
          { title: "Admission Officer", subtitle: "Verification & Eligibility", tag: "Implemented" },
          { title: "Admin / Super-Admin", subtitle: "Seat Allocation & Oversight", tag: "Implemented" },
        ],
      },
      {
        layerName: "2. Admission Workflow & Processing Layer",
        nodes: [
          { title: "Document Validation", subtitle: "Upload & Verification", tag: "Implemented" },
          { title: "Eligibility & Marks Engine", subtitle: "Academic Calculations", tag: "Implemented" },
          { title: "Seat Allocation Workflow", subtitle: "Admission Management", tag: "Implemented" },
        ],
      },
      {
        layerName: "3. Persistence & Deployment",
        nodes: [
          { title: "PostgreSQL Database", subtitle: "Relational Schema & Dashboards", tag: "Core" },
          { title: "Cloudflare Pages", subtitle: "jcererp-system.pages.dev (400+ Users)", tag: "Core" },
        ],
      },
    ],
    myContributions: [
      "TODO: Add your verified specific modules, frontend/backend responsibilities, and database tasks here.",
    ],
    contributionsEditableNote:
      "Exact personal contributions, responsibilities, and screenshots should be updated after verifying project details.",
    technologies: [
      "PostgreSQL",
      "Web Application Architecture",
      "Role-Based Access Control",
      "Academic Dashboards",
      "Cloudflare Pages",
    ],
    liveUrl: "https://jcererp-system.pages.dev",
    metricsLabel: "Used by 400+ people",
    screenshots: [
      {
        caption: "Student Application & Document Upload Portal (Add Screenshot)",
        imageUrl: null,
      },
      {
        caption: "Admission Officer Verification & Academic Dashboard (Add Screenshot)",
        imageUrl: null,
      },
    ],
  },
  {
    slug: "kavach-rakshakavach",
    title: "Kavach / RakshaKavach",
    subtitle: "Adaptive Cybersecurity Solution for Rural Digital Banking",
    category: "Cybersecurity & FinTech",
    statusLabel: "Hackathon Prototype",
    summary:
      "An adaptive digital banking security concept and prototype designed to protect rural and first-time digital payment users from fake payment screenshots, malicious QR codes, and social-engineering fraud.",
    problemStatement:
      "Rapid adoption of digital payments in rural and semi-urban regions has exposed first-time users to fake payment screenshots, tampered QR codes, and phishing attacks due to limited security tooling and awareness.",
    proposedSolution:
      "A multi-layered adaptive security framework combining OTP and CAPTCHA verification gates, fraud-detection concepts for QR codes and payment screenshots, and cryptographic data protection using SHA-256 and AES concepts.",
    implementedFeatures: [
      "Prototype workflow demonstrating OTP and CAPTCHA security verification",
      "Initial user-facing fraud-awareness and verification interface (Update with exact implemented modules)",
    ],
    proposedFeatures: [
      "Automated QR code fraud identification prior to payment execution",
      "Payment screenshot authenticity and tampering detection",
      "Adaptive risk scoring tailored for rural digital banking transactions",
      "End-to-end data protection utilizing SHA-256 hashing and AES encryption concepts",
    ],
    architectureHighlights: [
      "Clear separation between implemented prototype flows and proposed cryptographic/detection modules",
      "Defense-in-depth design combining OTP/CAPTCHA gates with SHA-256 and AES concepts",
    ],
    architectureDiagram: [
      {
        layerName: "1. User & Transaction Entry",
        nodes: [
          { title: "Rural Banking User", subtitle: "QR Scan / Payment Flow", tag: "Core" },
        ],
      },
      {
        layerName: "2. Implemented Verification Gate",
        nodes: [
          { title: "OTP Verification", subtitle: "Identity Confirmation", tag: "Implemented" },
          { title: "CAPTCHA Challenge", subtitle: "Anti-Automation Check", tag: "Implemented" },
        ],
      },
      {
        layerName: "3. Proposed Fraud Detection & Cryptography",
        nodes: [
          { title: "QR Fraud Identifier", subtitle: "Malicious Payload Check", tag: "Proposed" },
          { title: "Screenshot Fraud Check", subtitle: "Tampering Detection", tag: "Proposed" },
          { title: "SHA-256 & AES Layer", subtitle: "Integrity & Encryption Concepts", tag: "Proposed" },
        ],
      },
    ],
    myContributions: [
      "TODO: Specify your exact role (concept design, UI, security logic, or hackathon presentation).",
    ],
    contributionsEditableNote:
      "Implemented features and proposed features are separated above; refine exact implemented modules as needed.",
    technologies: [
      "Cybersecurity Concepts",
      "SHA-256",
      "AES Encryption",
      "OTP & CAPTCHA Security",
      "Fraud Detection",
    ],
    screenshots: [
      {
        caption: "Kavach / RakshaKavach Verification Interface (Add Screenshot)",
        imageUrl: null,
      },
    ],
  },
  {
    slug: "blue-carbon-carbonet-econexa",
    title: "Blue Carbon / Carbonet / EcoNexa",
    subtitle: "Environmental Monitoring & Carbon Project Tracking",
    category: "ClimateTech & Sustainability",
    statusLabel: "Concept & Prototype",
    summary:
      "An environmental monitoring and carbon project tracking platform built to support Measurement, Reporting, and Verification (MRV) for blue carbon ecosystems alongside Panchayat and administrative dashboards.",
    problemStatement:
      "Coastal blue carbon and local sustainability initiatives often lack standardized Measurement, Reporting, and Verification (MRV) workflows, making it difficult for panchayats and administrators to track and audit environmental impact.",
    proposedSolution:
      "A unified climate-tracking platform enabling structured carbon data collection, MRV workflows, environmental reporting, and dedicated dashboards for Panchayat and administrative stakeholders.",
    implementedFeatures: [
      "Blue carbon ecosystem monitoring dashboard views",
      "Carbon data tracking and environmental reporting layouts",
      "Panchayat and administrative dashboard interfaces (Update with exact implemented state)",
    ],
    proposedFeatures: [
      "End-to-end automated Measurement, Reporting, and Verification (MRV) pipeline",
      "Auditable carbon project tracking and climate reporting exports",
    ],
    architectureHighlights: [
      "Designed around Measurement, Reporting, and Verification (MRV) standards",
      "Two-tier stakeholder visibility separating Panchayat inputs from administrative oversight",
    ],
    architectureDiagram: [
      {
        layerName: "1. Stakeholder Interfaces",
        nodes: [
          { title: "Panchayat Dashboard", subtitle: "Local Ecosystem Data Input", tag: "Implemented" },
          { title: "Admin Dashboard", subtitle: "Oversight & Climate Reporting", tag: "Implemented" },
        ],
      },
      {
        layerName: "2. MRV & Carbon Tracking Core",
        nodes: [
          { title: "Measurement (M)", subtitle: "Blue Carbon Metrics", tag: "Core" },
          { title: "Reporting (R)", subtitle: "Environmental Summaries", tag: "Core" },
          { title: "Verification (V)", subtitle: "Audit & Compliance Pipeline", tag: "Proposed" },
        ],
      },
      {
        layerName: "3. Sustainability Output",
        nodes: [
          { title: "Carbon Project Registry", subtitle: "Structured Ecosystem Records", tag: "Core" },
        ],
      },
    ],
    myContributions: [
      "TODO: Add your verified contributions to the dashboards, data model, or MRV workflow.",
    ],
    technologies: [
      "MRV Workflows",
      "Environmental Data Tracking",
      "Web Dashboards",
      "Sustainability Analytics",
    ],
    screenshots: [
      {
        caption: "Panchayat & Administrative Carbon Dashboard (Add Screenshot)",
        imageUrl: null,
      },
    ],
  },
  {
    slug: "agritrust",
    title: "AgriTrust",
    subtitle: "Blockchain-Based Agricultural Solution",
    category: "Blockchain & Full-Stack",
    statusLabel: "Academic / Hackathon Project",
    summary:
      "A blockchain-inspired agricultural supply and trust platform built with React.js, Node.js, and MySQL to improve transparency and traceability across agricultural stakeholders.",
    problemStatement:
      "Agricultural supply chains frequently suffer from opaque pricing, intermediary dependency, and lack of verifiable provenance records for produce quality and transactions.",
    proposedSolution:
      "A transparent agricultural platform combining a React.js frontend, Node.js backend, and MySQL database with blockchain concepts to record traceable transactions and strengthen trust between farmers and buyers.",
    implementedFeatures: [
      "React.js frontend interface for agricultural workflows",
      "Node.js backend API service layer",
      "MySQL relational database for structured agricultural records",
    ],
    proposedFeatures: [
      "Full on-chain smart contract settlement and immutable produce provenance verification",
    ],
    architectureHighlights: [
      "Three-tier web architecture: React.js client + Node.js server + MySQL database",
      "Modular backend designed to integrate decentralized blockchain ledger verification",
    ],
    architectureDiagram: [
      {
        layerName: "1. Client Layer",
        nodes: [
          { title: "React.js Frontend", subtitle: "Farmer & Buyer Workflows", tag: "Implemented" },
        ],
      },
      {
        layerName: "2. Application Server",
        nodes: [
          { title: "Node.js Backend", subtitle: "REST APIs & Business Logic", tag: "Implemented" },
        ],
      },
      {
        layerName: "3. Data & Trust Layer",
        nodes: [
          { title: "MySQL Database", subtitle: "Structured Agricultural Records", tag: "Implemented" },
          { title: "Blockchain Ledger", subtitle: "Immutable Provenance & Trust", tag: "Proposed" },
        ],
      },
    ],
    myContributions: [
      "TODO: Add your verified contributions across React.js, Node.js, or MySQL.",
    ],
    technologies: ["React.js", "Node.js", "MySQL", "Blockchain Concepts"],
    screenshots: [
      {
        caption: "AgriTrust Application Interface (Add Screenshot)",
        imageUrl: null,
      },
    ],
  },
  {
    slug: "jarvis-voice-assistant",
    title: "Jarvis Voice Assistant",
    subtitle: "AI & Voice-Driven Assistant (Hackathon Project)",
    category: "Artificial Intelligence",
    statusLabel: "Hackathon Project",
    summary:
      "An AI-powered voice assistant project associated with a Hackforge hackathon recognition, designed to interpret spoken commands and assist users with automated tasks.",
    problemStatement:
      "Manual navigation across repetitive desktop and web workflows can be streamlined through natural voice-driven interaction and intelligent command interpretation.",
    proposedSolution:
      "A voice-activated assistant capable of capturing user speech, interpreting intent, and executing automated helper actions.",
    implementedFeatures: [
      "TODO: List the exact verified voice commands and capabilities implemented in your Jarvis project.",
    ],
    architectureHighlights: [
      "Associated with Hackforge hackathon recognition",
      "Structured pipeline from speech capture to intent handling and task execution",
    ],
    architectureDiagram: [
      {
        layerName: "1. Input Capture",
        nodes: [
          { title: "Voice Input", subtitle: "Microphone Audio Stream", tag: "Core" },
        ],
      },
      {
        layerName: "2. Intelligence & Parsing",
        nodes: [
          { title: "Speech Recognition", subtitle: "Audio-to-Text Processing", tag: "Core" },
          { title: "Intent Router", subtitle: "Command Classification", tag: "Core" },
        ],
      },
      {
        layerName: "3. Action & Response",
        nodes: [
          { title: "Task Automation", subtitle: "System & Query Execution", tag: "Core" },
          { title: "Voice Feedback", subtitle: "Spoken Assistant Response", tag: "Core" },
        ],
      },
    ],
    myContributions: [
      "TODO: Add your exact contributions, libraries used, and demo screenshots once supplied.",
    ],
    technologies: ["Python", "AI / Voice Processing", "Automation"],
    screenshots: [
      {
        caption: "Jarvis Voice Assistant Demo (Add Screenshot)",
        imageUrl: null,
      },
    ],
  },
];
