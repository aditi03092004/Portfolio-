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
 * and a dedicated `/projects/<slug>` detail page.
 */
export const projectsData: ProjectDetail[] = [
  {
    slug: "smart-admission-erp",
    title: "Smart Admission ERP System",
    subtitle: "College Admission Management & Automation Platform",
    category: "Full-Stack Web & Database System",
    statusLabel: "Live • 400+ Users",
    summary:
      "A comprehensive college admission management and automation platform featuring role-based workflows, document validation, eligibility verification, and PostgreSQL-backed academic dashboards.",
    problemStatement:
      "Traditional college admission processes rely heavily on manual paperwork, scattered spreadsheets, and repetitive document checks, leading to delays in eligibility verification, seat allocation, and reporting.",
    proposedSolution:
      "A centralized web-based ERP platform that digitizes the entire admission lifecycle—from online student applications and document uploads to multi-tier verification, marks calculation, and seat allocation workflows.",
    implementedFeatures: [
      "Online admission application submission workflow",
      "Document uploads and verification pipeline",
      "Role-based workflows for Students, Administrators, Admission Officers, and Super-Admins",
      "Eligibility verification and marks calculation",
      "Admission management and seat allocation workflow",
      "Academic dashboards backed by PostgreSQL database architecture",
      "Document processing and validation",
    ],
    architectureHighlights: [
      "PostgreSQL relational schema designed for multi-role admission records and auditability",
      "Structured role-based access separation (Student, Admission Officer, Admin, Super-Admin)",
      "Deployed and accessible online with 400+ reported users",
    ],
    myContributions: [
      "TODO: Add your verified specific modules, backend/frontend responsibilities, and database tasks here.",
    ],
    contributionsEditableNote:
      "Exact personal contributions, responsibilities, and verified architecture diagrams should be updated after final review.",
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
      "An adaptive digital banking security concept and prototype aimed at protecting rural and first-time digital payment users from QR, screenshot, and social-engineering fraud.",
    problemStatement:
      "Rapid adoption of digital payments in rural and semi-urban regions has exposed users to fake payment screenshots, malicious QR codes, and phishing attempts due to limited security awareness.",
    proposedSolution:
      "A multi-layered security layer combining verification checks, fraud-detection concepts, user-friendly alerts, and cryptographic data protection.",
    implementedFeatures: [
      "Core prototype workflow demonstrating OTP and CAPTCHA verification concepts",
      "Initial fraud-awareness and verification UI concepts (Update with exact implemented modules)",
    ],
    proposedFeatures: [
      "Automated QR code fraud identification before payment execution",
      "Payment screenshot authenticity and tampering detection",
      "Adaptive risk scoring for rural digital banking transactions",
      "End-to-end data protection utilizing SHA-256 hashing and AES encryption concepts",
    ],
    architectureHighlights: [
      "Clear separation between implemented prototype flows and proposed cryptographic/AI detection modules",
      "Designed around SHA-256 integrity checks, AES encryption concepts, and OTP/CAPTCHA defense",
    ],
    myContributions: [
      "TODO: Specify your exact role (concept design, UI, security logic, or presentation).",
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
      "An environmental monitoring and carbon project tracking platform built to support Measurement, Reporting, and Verification (MRV) for blue carbon ecosystems and local administrative dashboards.",
    problemStatement:
      "Coastal and local carbon conservation projects often lack transparent, standardized Measurement, Reporting, and Verification (MRV) tools, making it difficult for panchayats and administrators to track ecological impact.",
    proposedSolution:
      "A unified climate-tracking platform enabling structured carbon data collection, MRV workflows, environmental reporting, and role-specific dashboards for Panchayat and administrative stakeholders.",
    implementedFeatures: [
      "Blue carbon ecosystem monitoring dashboard concepts",
      "Carbon data tracking and environmental reporting views",
      "Panchayat and administrative dashboard layouts (Update with exact implemented state)",
    ],
    proposedFeatures: [
      "End-to-end automated Measurement, Reporting, and Verification (MRV) pipeline",
      "Verified carbon credit audit trail and sustainability reporting exports",
    ],
    architectureHighlights: [
      "Designed around MRV (Measurement, Reporting, and Verification) standards",
      "Multi-stakeholder view separating Panchayat-level inputs from administrative oversight",
    ],
    myContributions: [
      "TODO: Add your verified contributions to the dashboard, data model, or MRV workflow.",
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
      "A blockchain-inspired agricultural supply and trust platform built with React.js, Node.js, and MySQL to improve transparency between farmers, buyers, and stakeholders.",
    problemStatement:
      "Agricultural supply chains often suffer from opaque pricing, middleman dependency, and lack of verifiable provenance records for produce quality and transactions.",
    proposedSolution:
      "A transparent agricultural platform combining a React.js frontend, Node.js backend, and MySQL database with blockchain concepts to record traceable transactions and build trust across participants.",
    implementedFeatures: [
      "React.js user interface for agricultural workflows",
      "Node.js backend API integration",
      "MySQL relational database for structured agricultural records",
    ],
    proposedFeatures: [
      "Full on-chain smart contract settlement and immutable produce provenance verification",
    ],
    architectureHighlights: [
      "Three-tier web architecture: React.js client + Node.js server + MySQL database",
      "Modular design ready for blockchain ledger integration",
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
      "An AI-powered voice assistant project associated with a hackathon recognition, designed to interpret voice commands and assist users with automated tasks.",
    problemStatement:
      "Manual navigation across repetitive desktop and web tasks can be streamlined through natural voice-driven interaction and intelligent command handling.",
    proposedSolution:
      "A voice-activated assistant capable of listening to user prompts, processing intent, and executing helpful actions.",
    implementedFeatures: [
      "TODO: List the exact verified voice commands and capabilities implemented in your Jarvis project.",
    ],
    architectureHighlights: [
      "Associated with Hackforge hackathon recognition",
      "Structured to showcase actual capabilities and screenshots once supplied",
    ],
    myContributions: [
      "TODO: Add your exact contributions, libraries used (e.g., Python speech recognition), and demo screenshots.",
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
