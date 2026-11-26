export interface EducationItem {
  degree: string;
  branch: string;
  institution: string;
  location: string;
  graduationYear: string;
  status: string;
  highlights: string[];
}

export interface ProfileData {
  name: string;
  headline: string;
  subHeadline: string;
  heroBio: string;
  aboutParagraphs: string[];
  aboutHighlights: { label: string; value: string; note?: string }[];
  education: EducationItem;
  contact: {
    email: string;
    isEmailPlaceholder: boolean;
    location: string;
    githubUrl: string;
    linkedinUrl: string;
    isLinkedinPlaceholder: boolean;
    resumeUrl: string;
    isResumePlaceholder: boolean;
  };
}

/**
 * EDITABLE PROFILE DATA
 * Update your email, LinkedIn URL, and resume PDF path in the `contact` object below.
 */
export const profileData: ProfileData = {
  name: "Aditi Hundre",
  headline: "Hello, I'm Aditi Hundre.",
  subHeadline:
    "Computer Science Engineering Student | Hackathon Winner | Research Paper Author",
  heroBio:
    "I enjoy building technology-driven solutions, exploring artificial intelligence and developing projects that solve real-world problems.",
  aboutParagraphs: [
    "I am a Computer Science and Engineering undergraduate (Class of 2027) at Jain College of Engineering & Research, Udyambag, Belagavi, Karnataka, India.",
    "My work spans full-stack web applications, database-driven institutional systems, AI-assisted development, and practical problem-solving through national and inter-college hackathons.",
    "From building a live college admission ERP platform used by over 400 users to authoring a research paper for IJERT and designing cybersecurity and sustainability prototypes, I focus on creating software that is structured, reliable, and impactful.",
  ],
  aboutHighlights: [
    {
      label: "Degree & Branch",
      value: "B.E. in Computer Science & Engineering",
      note: "Graduating 2027",
    },
    {
      label: "Hackathon Track Record",
      value: "Multiple National & Inter-College Wins",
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
    degree: "Bachelor of Engineering (B.E.)",
    branch: "Computer Science and Engineering",
    institution: "Jain College of Engineering & Research",
    location: "Udyambag, Belagavi, Karnataka, India",
    graduationYear: "2027",
    status: "Pursuing (Expected Graduation: 2027)",
    highlights: [
      "Core focus on Software Development, Database Architecture, AI & Emerging Technologies.",
      "Active participant and winner across inter-college and national-level 24-hour hackathons.",
      "Author of an IJERT research paper connected to institutional ERP automation.",
    ],
  },
  contact: {
    // Replace with your real email address (e.g., "aditi@example.com")
    email: "TODO: Add your verified email address",
    isEmailPlaceholder: true,
    location: "Belagavi, Karnataka, India",
    githubUrl: "https://github.com/aditi03092004",
    // Replace with your real LinkedIn profile URL
    linkedinUrl: "",
    isLinkedinPlaceholder: true,
    // Place your PDF in the `public/` folder (e.g., "/Aditi_Hundre_Resume.pdf") and update below
    resumeUrl: "",
    isResumePlaceholder: true,
  },
};
