import type { ApplicationCard } from "./types";

export const demoApplications: ApplicationCard[] = [
  { id: "a1", company: "Linear", role: "Product Engineer", location: "Remote · US", source: "Referral", status: "interview", appliedAt: "2026-11-27", nextAction: "Design interview · Dec 8", fitScore: 91, initials: "L", tone: "violet" },
  { id: "a2", company: "Vercel", role: "Frontend Engineer", location: "Remote", source: "Direct", status: "screen", appliedAt: "2026-11-29", nextAction: "Send work samples", fitScore: 86, initials: "V", tone: "sky" },
  { id: "a3", company: "Figma", role: "Software Engineer", location: "San Francisco", source: "LinkedIn", status: "applied", appliedAt: "2026-12-01", nextAction: "Follow up · Dec 10", fitScore: 82, initials: "F", tone: "rose" },
  { id: "a4", company: "Notion", role: "Full-stack Engineer", location: "New York", source: "Company site", status: "saved", appliedAt: "2026-12-03", fitScore: 78, initials: "N", tone: "amber" },
  { id: "a5", company: "Resend", role: "Product Engineer", location: "Remote", source: "Community", status: "offer", appliedAt: "2026-11-09", nextAction: "Review offer", fitScore: 94, initials: "R", tone: "emerald" },
];
