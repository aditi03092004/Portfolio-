export interface ResearchPublication {
  id: string;
  paperTitle: string;
  isTitlePlaceholder: boolean;
  journalName: string;
  publicationDate: string;
  isDatePlaceholder: boolean;
  volumeIssueDoi: string;
  isDoiPlaceholder: boolean;
  relatedProjectSlug: string;
  abstract: string;
  researchProblem: string;
  proposedSolution: string;
  researchContributions: string[];
  pdfUrl: string;
  isPdfPlaceholder: boolean;
  certificateImage: string | null;
}

/**
 * EDITABLE RESEARCH & PUBLICATIONS DATA
 * Replace placeholder title, date, DOI, PDF link, and certificate image
 * once verified from your official IJERT publication record.
 */
export const researchData: ResearchPublication[] = [
  {
    id: "ijert-smart-erp",
    paperTitle:
      "TODO: Add Exact Published IJERT Paper Title (Related to Smart Admission ERP System)",
    isTitlePlaceholder: true,
    journalName: "IJERT (International Journal of Engineering Research & Technology)",
    publicationDate: "TODO: Add Verified Publication Date",
    isDatePlaceholder: true,
    volumeIssueDoi: "TODO: Add Volume / Issue / DOI (Do not invent)",
    isDoiPlaceholder: true,
    relatedProjectSlug: "smart-admission-erp",
    abstract:
      "This research paper examines the design and implementation of a Smart Admission ERP System for higher-education institutions, focusing on automating student admission applications, document verification, eligibility assessment, and administrative seat allocation workflows. (Replace with exact published abstract.)",
    researchProblem:
      "Manual and fragmented college admission workflows create bottlenecks in document validation, academic marks calculation, eligibility screening, and multi-role coordination.",
    proposedSolution:
      "A structured, database-backed ERP architecture using PostgreSQL and role-based workflows (Student, Admission Officer, Admin, Super-Admin) to streamline admission management and reporting.",
    researchContributions: [
      "Structured workflow modeling for end-to-end digital college admissions.",
      "Role-based verification and eligibility calculation architecture.",
      "Real-world institutional deployment supporting 400+ users.",
    ],
    pdfUrl: "",
    isPdfPlaceholder: true,
    certificateImage: null,
  },
];
