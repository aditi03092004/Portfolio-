import rawContent from "../../portfolio_content.md?raw";
import type { ProfileData } from "../data/profile";
import type { AchievementItem, AchievementLevel } from "../data/achievements";
import type { ArchitectureLayer, ProjectDetail } from "../data/projects";
import type { ResearchPublication } from "../data/research";
import type { ExperienceItem, ExperienceType } from "../data/experience";
import type { SkillCategory } from "../data/skills";
import type { CertificationItem } from "../data/certifications";

function isPending(val: string | undefined): boolean {
  if (!val) return true;
  const trimmed = val.trim();
  return trimmed === "" || trimmed.toUpperCase() === "PENDING";
}

function splitTopSections(md: string): Record<string, string> {
  const sections: Record<string, string> = {};
  const parts = md.split(/\r?\n## /);
  for (let i = 1; i < parts.length; i++) {
    const firstNewline = parts[i].indexOf("\n");
    if (firstNewline === -1) continue;
    const title = parts[i].slice(0, firstNewline).trim();
    const body = parts[i].slice(firstNewline + 1).trim();
    sections[title] = body;
  }
  return sections;
}

function splitSubSections(body: string): { title: string; body: string }[] {
  const result: { title: string; body: string }[] = [];
  const normalized = "\n" + body;
  const parts = normalized.split(/\r?\n### /);
  for (let i = 1; i < parts.length; i++) {
    const firstNewline = parts[i].indexOf("\n");
    if (firstNewline === -1) continue;
    const title = parts[i].slice(0, firstNewline).trim();
    const subBody = parts[i].slice(firstNewline + 1).trim();
    result.push({ title, body: subBody });
  }
  return result;
}

function parseFields(body: string): Record<string, string | string[]> {
  const fields: Record<string, string | string[]> = {};
  const lines = body.split(/\r?\n/);
  let currentListKey: string | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const fieldMatch = line.match(/^- \*\*([^*:]+):\*\*\s*(.*)$/);
    if (fieldMatch) {
      const key = fieldMatch[1].trim();
      const val = fieldMatch[2].trim();
      if (val === "") {
        fields[key] = [];
        currentListKey = key;
      } else {
        fields[key] = val;
        currentListKey = null;
      }
      continue;
    }

    const subItemMatch = line.match(/^\s{2,}-\s+(.*)$/);
    if (subItemMatch && currentListKey) {
      const arr = fields[currentListKey];
      if (Array.isArray(arr)) {
        arr.push(subItemMatch[1].trim());
      }
    }
  }
  return fields;
}

function getStr(
  fields: Record<string, string | string[]>,
  key: string,
  fallback = "PENDING"
): string {
  const v = fields[key];
  if (typeof v === "string") return v;
  if (Array.isArray(v)) return v.join(", ");
  return fallback;
}

function getList(
  fields: Record<string, string | string[]>,
  key: string
): string[] {
  const v = fields[key];
  if (Array.isArray(v)) return v;
  if (typeof v === "string" && v.trim()) {
    return v
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

const defaultArchitectureDiagrams: Record<string, ArchitectureLayer[]> = {
  "smart-admission-erp": [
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
  "kavach-rakshakavach": [
    {
      layerName: "1. User & Transaction Entry",
      nodes: [{ title: "Rural Banking User", subtitle: "QR Scan / Payment Flow", tag: "Core" }],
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
  "blue-carbon-carbonet-econexa": [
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
      nodes: [{ title: "Carbon Project Registry", subtitle: "Structured Ecosystem Records", tag: "Core" }],
    },
  ],
  agritrust: [
    {
      layerName: "1. Client Layer",
      nodes: [{ title: "React.js Frontend", subtitle: "Farmer & Buyer Workflows", tag: "Implemented" }],
    },
    {
      layerName: "2. Application Server",
      nodes: [{ title: "Node.js Backend", subtitle: "REST APIs & Business Logic", tag: "Implemented" }],
    },
    {
      layerName: "3. Data & Trust Layer",
      nodes: [
        { title: "MySQL Database", subtitle: "Structured Agricultural Records", tag: "Implemented" },
        { title: "Blockchain Ledger", subtitle: "Immutable Provenance & Trust", tag: "Proposed" },
      ],
    },
  ],
  "jarvis-voice-assistant": [
    {
      layerName: "1. Input Capture",
      nodes: [{ title: "Voice Input", subtitle: "Microphone Audio Stream", tag: "Core" }],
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
};

export function parsePortfolioContent() {
  const sections = splitTopSections(rawContent);

  // 1. Personal & Contact & Education
  const personalFields = parseFields(sections["Personal Information"] || "");
  const contactFields = parseFields(sections["Contact Information"] || "");
  const eduFields = parseFields(sections["Education"] || "");

  const emailVal = getStr(contactFields, "Email", getStr(personalFields, "Email"));
  const linkedinVal = getStr(
    contactFields,
    "LinkedIn",
    getStr(personalFields, "LinkedIn")
  );
  const githubVal = getStr(contactFields, "GitHub", getStr(personalFields, "GitHub"));
  const resumeVal = getStr(personalFields, "Resume PDF");

  const profileData: ProfileData = {
    name: getStr(personalFields, "Name", "Aditi Hundre"),
    headline: getStr(personalFields, "Headline", "Hello, I'm Aditi Hundre."),
    subHeadline: getStr(
      personalFields,
      "Role / Tagline",
      "Computer Science Engineering Student | Hackathon Winner | Research Paper Author"
    ),
    heroBio: getStr(personalFields, "Bio", ""),
    aboutParagraphs: [
      getStr(personalFields, "About Paragraph 1", ""),
      getStr(personalFields, "About Paragraph 2", ""),
      getStr(personalFields, "About Paragraph 3", ""),
    ].filter(Boolean),
    aboutHighlights: [
      {
        label: "Degree & Branch",
        value: "B.E. in Computer Science & Engineering",
        note: `Graduating ${getStr(eduFields, "Graduation Year", "2027")}`,
      },
      {
        label: "Hackathon Track Record",
        value: "National & Inter-College Wins",
        note: "1st, 2nd & 3rd National Places + 4 JCER Wins",
      },
      {
        label: "Production Impact",
        value: "400+ Users",
        note: "Smart Admission ERP System (Live)",
      },
      {
        label: "Research",
        value: "IJERT Author",
        note: "Paper related to Smart ERP System",
      },
    ],
    education: {
      degree: getStr(eduFields, "Degree", "Bachelor of Engineering (B.E.)"),
      branch: getStr(eduFields, "Branch", "Computer Science and Engineering"),
      institution: getStr(eduFields, "Institution", "Jain College of Engineering & Research"),
      location: getStr(eduFields, "Location", "Udyambag, Belagavi, Karnataka, India"),
      graduationYear: getStr(eduFields, "Graduation Year", "2027"),
      status: getStr(eduFields, "Status", "Pursuing (Expected Graduation: 2027)"),
      highlights: getList(eduFields, "Highlights"),
    },
    contact: {
      email: isPending(emailVal) ? "PENDING" : emailVal,
      isEmailPlaceholder: isPending(emailVal),
      location: getStr(contactFields, "Location", "Belagavi, Karnataka, India"),
      githubUrl: isPending(githubVal) ? "" : githubVal,
      isGithubPlaceholder: isPending(githubVal),
      linkedinUrl: isPending(linkedinVal) ? "" : linkedinVal,
      isLinkedinPlaceholder: isPending(linkedinVal),
      resumeUrl: isPending(resumeVal) ? "" : resumeVal,
      isResumePlaceholder: isPending(resumeVal),
    },
  };

  // 2. Hackathon Achievements
  const achSub = splitSubSections(sections["Hackathon Achievements"] || "");
  const achievementsData: AchievementItem[] = achSub.map((sub, idx) => {
    const f = parseFields(sub.body);
    const levelRaw = getStr(f, "Competition Level", "Recognition");
    const competitionLevel: AchievementLevel =
      levelRaw === "National" || levelRaw === "Inter-College"
        ? levelRaw
        : "Recognition";
    const certVal = getStr(f, "Certificate Image");
    const photoVal = getStr(f, "Event Photo");
    const projVal = getStr(f, "Associated Project");

    return {
      id: `ach-${idx}-${sub.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      eventName: sub.title,
      competitionLevel,
      positionAchieved: getStr(f, "Position Achieved", "PENDING"),
      eventLocation: getStr(f, "Event Location", "PENDING"),
      datePlaceholder: isPending(getStr(f, "Date")) ? "Date: PENDING" : getStr(f, "Date"),
      eventDescription: getStr(f, "Description", ""),
      certificateImage: isPending(certVal) ? null : certVal,
      eventPhoto: isPending(photoVal) ? null : photoVal,
      associatedProject: isPending(projVal) ? undefined : projVal,
    };
  });

  // 3. Projects
  const projSub = splitSubSections(sections["Projects"] || "");
  const projectsData: ProjectDetail[] = projSub.map((sub) => {
    const f = parseFields(sub.body);
    const slug = getStr(
      f,
      "Slug",
      sub.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")
    );
    const liveVal = getStr(f, "Live deployment link");
    const repoVal = getStr(f, "GitHub repository link");
    const achVal = getStr(f, "Achievement or recognition");
    const contribVal = getStr(f, "My contribution");
    const screenshotsRaw = getList(f, "Screenshots");
    const screenshots =
      screenshotsRaw.length > 0 && !isPending(screenshotsRaw[0])
        ? screenshotsRaw.map((url, i) => ({
            caption: `${sub.title} Screenshot ${i + 1}`,
            imageUrl: url,
          }))
        : [{ caption: `${sub.title} Screenshot (PENDING)`, imageUrl: null }];

    const proposedList = getList(f, "Features proposed").filter((x) => !isPending(x));

    return {
      slug,
      title: sub.title,
      subtitle: getStr(f, "Objective", ""),
      objective: getStr(f, "Objective", "PENDING"),
      category: getStr(f, "Category", "Software Project"),
      statusLabel: getStr(f, "Status", "Project"),
      summary: getStr(f, "Description", ""),
      problemStatement: getStr(f, "Problem statement", "PENDING"),
      proposedSolution: getStr(f, "Objective", "PENDING"),
      implementedFeatures: getList(f, "Features implemented"),
      proposedFeatures: proposedList.length > 0 ? proposedList : undefined,
      architectureHighlights: [
        ...(isPending(achVal) ? [] : [`Recognition: ${achVal}`]),
        `Status: ${getStr(f, "Status", "Project")}`,
      ],
      architectureDiagram: defaultArchitectureDiagrams[slug] || [
        {
          layerName: "1. Application Layer",
          nodes: [{ title: sub.title, subtitle: getStr(f, "Category", ""), tag: "Core" }],
        },
      ],
      myContributions: isPending(contribVal) ? ["PENDING"] : [contribVal],
      contributionsEditableNote: isPending(contribVal)
        ? "Update 'My contribution' in portfolio_content.md once verified."
        : undefined,
      technologies: getList(f, "Technologies used"),
      liveUrl: isPending(liveVal) ? undefined : liveVal,
      repoUrl: isPending(repoVal) ? undefined : repoVal,
      achievementRecognition: isPending(achVal) ? undefined : achVal,
      screenshots,
    };
  });

  // 4. Research Publications
  const resSub = splitSubSections(sections["Research Publications"] || "");
  const researchData: ResearchPublication[] = resSub.map((sub, idx) => {
    const f = parseFields(sub.body);
    const titleVal = getStr(f, "Paper Title");
    const dateVal = getStr(f, "Publication Date");
    const doiVal = getStr(f, "Volume / Issue / DOI");
    const pdfVal = getStr(f, "PDF Link");
    const certVal = getStr(f, "Publication Certificate");

    return {
      id: `research-${idx}`,
      paperTitle: isPending(titleVal) ? `${sub.title} — Title PENDING` : titleVal,
      isTitlePlaceholder: isPending(titleVal),
      journalName: getStr(f, "Journal Name", "IJERT"),
      publicationDate: isPending(dateVal) ? "Publication Date: PENDING" : dateVal,
      isDatePlaceholder: isPending(dateVal),
      volumeIssueDoi: isPending(doiVal) ? "Volume / Issue / DOI: PENDING" : doiVal,
      isDoiPlaceholder: isPending(doiVal),
      relatedProjectSlug: getStr(f, "Related Project Slug", "smart-admission-erp"),
      abstract: getStr(f, "Abstract", "PENDING"),
      researchProblem: getStr(f, "Research Problem", "PENDING"),
      proposedSolution: getStr(f, "Proposed Solution", "PENDING"),
      researchContributions: getList(f, "Research Contributions"),
      pdfUrl: isPending(pdfVal) ? "" : pdfVal,
      isPdfPlaceholder: isPending(pdfVal),
      certificateImage: isPending(certVal) ? null : certVal,
    };
  });

  // 5. Internships
  const expSub = splitSubSections(sections["Internships"] || "");
  const experienceData: ExperienceItem[] = expSub.map((sub, idx) => {
    const f = parseFields(sub.body);
    const nameVal = getStr(f, "Internship Name");
    const typeRaw = getStr(f, "Type", "Placeholder") as ExperienceType;
    const certVal = getStr(f, "Certificate");
    return {
      id: `exp-${idx}`,
      internshipName: isPending(nameVal) ? "Internship Details: PENDING" : nameVal,
      organization: getStr(f, "Organization", "PENDING"),
      role: getStr(f, "Role", "PENDING"),
      duration: getStr(f, "Duration", "PENDING"),
      type: typeRaw,
      responsibilities: getList(f, "Responsibilities"),
      technologies: getList(f, "Technologies"),
      certificateUrl: isPending(certVal) ? null : certVal,
      isPlaceholder: isPending(nameVal),
    };
  });

  // 6. Technical Skills
  const skillSub = splitSubSections(sections["Technical Skills"] || "");
  const skillCategories: SkillCategory[] = skillSub.map((sub) => {
    const f = parseFields(sub.body);
    const skillsRaw = getList(f, "Skills");
    return {
      id: sub.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: sub.title,
      description: getStr(f, "Description", ""),
      skills: skillsRaw.map((item) => {
        const hasPending = item.toLowerCase().includes("pending");
        return {
          name: item.replace(/\(PENDING[^)]*\)/i, "").trim(),
          note: hasPending ? "PENDING verification" : undefined,
        };
      }),
    };
  });

  // 7. Certifications
  const certSub = splitSubSections(sections["Certifications"] || "");
  const certificationsData: CertificationItem[] = certSub.map((sub, idx) => {
    const f = parseFields(sub.body);
    const credVal = getStr(f, "Credential Link");
    return {
      id: `cert-${idx}`,
      title: getStr(f, "Title", sub.title),
      issuer: getStr(f, "Issuer", "PENDING"),
      date: getStr(f, "Date", "PENDING"),
      credentialUrl: isPending(credVal) ? null : credVal,
      notes: getStr(f, "Notes", ""),
      isPending: isPending(getStr(f, "Issuer")),
    };
  });

  return {
    profileData,
    achievementsData,
    projectsData,
    researchData,
    experienceData,
    skillCategories,
    certificationsData,
  };
}
