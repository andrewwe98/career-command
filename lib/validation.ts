import { z } from "zod";

export const applicationStatuses = ["saved", "applied", "screen", "interview", "offer", "rejected", "withdrawn"] as const;

export const createApplicationSchema = z.object({
  company: z.string().trim().min(2, "Company name must be at least 2 characters.").max(160),
  role: z.string().trim().min(2, "Role must be at least 2 characters.").max(180),
  location: z.string().trim().max(160).optional(),
  source: z.string().trim().max(80).default("Direct"),
  jobUrl: z.string().url("Enter a complete job URL.").optional().or(z.literal("")),
  status: z.enum(applicationStatuses).default("saved"),
  jobDescription: z.string().trim().max(25000).optional(),
});

export const updateApplicationSchema = createApplicationSchema.partial().extend({
  status: z.enum(applicationStatuses).optional(),
  nextActionAt: z.string().datetime().nullable().optional(),
  archived: z.boolean().optional(),
});

export const tailorResumeSchema = z.object({
  resume: z.string().trim().min(80, "Paste at least 80 characters of resume content.").max(50000),
  jobDescription: z.string().trim().min(80, "Paste at least 80 characters of job description.").max(50000),
});
