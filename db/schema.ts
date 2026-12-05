import {
  boolean,
  date,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const applicationStatus = pgEnum("application_status", [
  "saved",
  "applied",
  "screen",
  "interview",
  "offer",
  "rejected",
  "withdrawn",
]);

export const interviewType = pgEnum("interview_type", ["phone", "video", "onsite", "take_home", "other"]);
export const documentKind = pgEnum("document_kind", ["resume", "cover_letter", "portfolio", "other"]);

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const companies = pgTable("companies", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 160 }).notNull(),
  website: varchar("website", { length: 500 }),
  industry: varchar("industry", { length: 100 }),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const applications = pgTable("applications", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  companyId: uuid("company_id").notNull().references(() => companies.id, { onDelete: "cascade" }),
  role: varchar("role", { length: 180 }).notNull(),
  location: varchar("location", { length: 160 }),
  source: varchar("source", { length: 80 }).notNull().default("Direct"),
  status: applicationStatus("status").notNull().default("saved"),
  jobUrl: varchar("job_url", { length: 1000 }),
  jobDescription: text("job_description"),
  salaryMin: integer("salary_min"),
  salaryMax: integer("salary_max"),
  salaryCurrency: varchar("salary_currency", { length: 3 }).notNull().default("USD"),
  appliedAt: date("applied_at"),
  nextActionAt: timestamp("next_action_at", { withTimezone: true }),
  archived: boolean("archived").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index("applications_user_status_idx").on(table.userId, table.status),
  index("applications_next_action_idx").on(table.userId, table.nextActionAt),
]);

export const interviews = pgTable("interviews", {
  id: uuid("id").defaultRandom().primaryKey(),
  applicationId: uuid("application_id").notNull().references(() => applications.id, { onDelete: "cascade" }),
  type: interviewType("type").notNull(),
  startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
  durationMinutes: integer("duration_minutes").notNull().default(30),
  interviewerNames: jsonb("interviewer_names").$type<string[]>().notNull().default([]),
  meetingUrl: varchar("meeting_url", { length: 1000 }),
  preparationNotes: text("preparation_notes"),
  completedAt: timestamp("completed_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (table) => [index("interviews_application_start_idx").on(table.applicationId, table.startsAt)]);

export const documents = pgTable("documents", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  applicationId: uuid("application_id").references(() => applications.id, { onDelete: "set null" }),
  kind: documentKind("kind").notNull(),
  name: varchar("name", { length: 180 }).notNull(),
  content: text("content").notNull(),
  version: integer("version").notNull().default(1),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (table) => [index("documents_user_kind_idx").on(table.userId, table.kind)]);

export const tailoringRuns = pgTable("tailoring_runs", {
  id: uuid("id").defaultRandom().primaryKey(),
  applicationId: uuid("application_id").notNull().references(() => applications.id, { onDelete: "cascade" }),
  resumeDocumentId: uuid("resume_document_id").references(() => documents.id, { onDelete: "set null" }),
  matchScore: integer("match_score").notNull(),
  matchedKeywords: jsonb("matched_keywords").$type<string[]>().notNull().default([]),
  missingKeywords: jsonb("missing_keywords").$type<string[]>().notNull().default([]),
  recommendations: jsonb("recommendations").$type<string[]>().notNull().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
