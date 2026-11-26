import { parsePortfolioContent } from "../lib/parsePortfolioContent";

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string | null;
  notes: string;
  isPending?: boolean;
}

export const { certificationsData } = parsePortfolioContent();
