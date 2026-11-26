export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

/**
 * EDITABLE TECHNICAL SKILLS DATA
 * Add, remove, or update skills and verification notes freely.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description: "Core programming languages used in projects and problem-solving.",
    skills: [
      { name: "Python" },
      { name: "C / C++", note: "Include / verify coursework & project usage" },
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    description: "Frontend and web technologies for responsive applications.",
    skills: [
      { name: "React.js" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
    ],
  },
  {
    id: "database",
    title: "Database",
    description: "Relational database design and structured data management.",
    skills: [{ name: "PostgreSQL" }, { name: "MySQL" }],
  },
  {
    id: "ai-emerging",
    title: "AI & Emerging Technologies",
    description: "Exploring intelligent systems, workflows, and decentralized concepts.",
    skills: [
      { name: "Generative AI" },
      { name: "Agentic AI" },
      { name: "AI-Assisted Development" },
      { name: "Blockchain" },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description: "Applied security concepts explored through hackathons and prototypes.",
    skills: [
      { name: "Encryption Concepts (AES, SHA-256)" },
      { name: "Digital Banking Security" },
      { name: "Fraud Detection Concepts" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    description: "Version control, development environments, and productivity tools.",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Google Antigravity" },
      { name: "Modern Web Dev Tools" },
    ],
  },
];
