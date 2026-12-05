export type ApplicationStatus = "saved" | "applied" | "screen" | "interview" | "offer" | "rejected" | "withdrawn";

export type ApplicationCard = {
  id: string;
  company: string;
  role: string;
  location: string;
  source: string;
  status: ApplicationStatus;
  appliedAt: string;
  nextAction?: string;
  fitScore: number;
  initials: string;
  tone: "sky" | "violet" | "amber" | "rose" | "emerald";
};
