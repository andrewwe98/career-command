"use client";

import { useMemo, useState } from "react";
import { BarChart3, Bell, BriefcaseBusiness, CalendarDays, Check, ChevronRight, CircleHelp, FileText, LayoutDashboard, Plus, Search, Settings, Sparkles, Target, X } from "lucide-react";
import { demoApplications } from "@/lib/demo-data";
import type { ApplicationCard, ApplicationStatus } from "@/lib/types";
import { analyzeTailoring, type TailoringResult } from "@/lib/tailoring";

const stageConfig: { key: ApplicationStatus; title: string }[] = [
  { key: "saved", title: "Saved" }, { key: "applied", title: "Applied" }, { key: "screen", title: "Screening" }, { key: "interview", title: "Interviewing" },
];

const navItems = [[LayoutDashboard, "Overview"], [BriefcaseBusiness, "Applications"], [CalendarDays, "Interviews"], [FileText, "Documents"], [BarChart3, "Insights"]] as const;

export function CareerDashboard() {
  const [applications, setApplications] = useState(demoApplications);
  const [search, setSearch] = useState("");
  const [showCapture, setShowCapture] = useState(false);
  const [showTailor, setShowTailor] = useState(false);
  const [toast, setToast] = useState("");
  const filtered = useMemo(() => applications.filter((app) => `${app.company} ${app.role}`.toLowerCase().includes(search.toLowerCase())), [applications, search]);
  const applicationsThisWeek = applications.filter((item) => item.status !== "saved").length;

  function saveApplication(input: { company: string; role: string; source: string; location: string }) {
    setApplications((current) => [{ id: `local-${Date.now()}`, company: input.company, role: input.role, location: input.location || "Location flexible", source: input.source || "Direct", status: "saved", appliedAt: new Date().toISOString().slice(0, 10), fitScore: 0, initials: input.company.slice(0, 1).toUpperCase(), tone: "sky" }, ...current]);
    setShowCapture(false); setToast("Application captured in your pipeline.");
  }

  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Target size={17} /></div><span>Career Command</span></div>
      <div className="nav-label">Workspace</div>
      {navItems.map(([Icon, label], index) => <button className={`nav-item ${index === 0 ? "active" : ""}`} key={label}><Icon size={17} /><span>{label}</span></button>)}
      <div className="nav-label" style={{ marginTop: 21 }}>Tools</div>
      <button className="nav-item" onClick={() => setShowTailor(true)}><Sparkles size={17} /><span>Resume tailor</span></button>
      <button className="nav-item"><Settings size={17} /><span>Settings</span></button>
      <div className="sidebar-bottom"><div className="profile"><div className="avatar">AW</div><div className="profile-copy"><b>Andrew Wells</b><br /><span style={{ color: "#64748b", fontSize: 11 }}>Personal workspace</span></div></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="search"><Search size={15} /><input aria-label="Search applications" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search applications" /></div><div style={{ display: "flex", alignItems: "center", gap: 16 }}><button aria-label="Notifications" style={{ border: 0, background: "transparent", color: "#64748b" }}><Bell size={18} /></button><CircleHelp size={18} color="#64748b" /></div></header>
      <div className="content">
        <div className="page-heading"><div><div className="eyebrow">Friday, December 4</div><h1>Good morning, Andrew.</h1><p className="subhead">A focused search beats a frantic one. Here&apos;s your next best move.</p></div><div style={{ display: "flex", gap: 9 }}><button className="button secondary" onClick={() => setShowTailor(true)}><Sparkles size={15} />Tailor resume</button><button className="button primary" onClick={() => setShowCapture(true)}><Plus size={16} />Add application</button></div></div>
        <section className="stat-grid">
          <Stat title="Active applications" value={applications.filter((item) => ["applied", "screen", "interview"].includes(item.status)).length.toString()} detail="2 need attention this week" />
          <Stat title="Applied this week" value={applicationsThisWeek.toString()} detail="↑ 50% from last week" positive />
          <Stat title="Interview conversion" value="28%" detail="Top 18% of your cohort" positive />
          <Stat title="Next milestone" value="Dec 8" detail="Linear design interview" warning />
        </section>
        <section className="dashboard-grid">
          <div className="card pipeline"><div className="panel-header"><div><div className="panel-title">Application pipeline</div><div style={{ color: "#94a3b8", fontSize: 11, marginTop: 3 }}>Drag your attention to what moves the search forward.</div></div><button className="panel-action">View all <ChevronRight size={13} style={{ verticalAlign: "-2px" }} /></button></div>
            <div className="stages">{stageConfig.map((stage) => <Stage key={stage.key} title={stage.title} items={filtered.filter((item) => item.status === stage.key)} />)}</div>
          </div>
          <div className="right-stack">
            <section className="card interview"><div className="panel-title" style={{ marginBottom: 14 }}>Up next</div><div className="interview-row"><div className="interview-date">DEC<br /><b style={{ fontSize: 17 }}>8</b></div><div className="interview-main"><div className="interview-name">Product design interview</div><div className="interview-meta">Linear · 10:00 AM CT · 60 min</div></div></div><div className="progress"><span style={{ width: "68%" }} /></div><div style={{ display: "flex", justifyContent: "space-between", color: "#64748b", fontSize: 11 }}><span>Preparation checklist</span><b style={{ color: "#4f46e5" }}>4 / 6 done</b></div></section>
            <section className="card focus"><div className="panel-title">Today&apos;s focus</div><div className="focus-list"><Focus text="Tailor resume for Vercel" done /><Focus text="Send Linear work samples" /><Focus text="Research Figma engineering culture" /><Focus text="Follow up with 2 recruiters" /></div><button className="panel-action" style={{ padding: 0, marginTop: 15 }}>Open task planner →</button></section>
          </div>
        </section>
      </div>
    </main>
    {showCapture && <CaptureDialog onClose={() => setShowCapture(false)} onSave={saveApplication} />}
    {showTailor && <TailorDialog onClose={() => setShowTailor(false)} />}
    {toast && <div className="toast">{toast}<button aria-label="Close" onClick={() => setToast("")} style={{ marginLeft: 12, border: 0, background: "transparent", color: "#fff" }}>×</button></div>}
  </div>;
}

function Stat({ title, value, detail, positive, warning }: { title: string; value: string; detail: string; positive?: boolean; warning?: boolean }) { return <div className="card stat"><div className="stat-title">{title}</div><div className="stat-value">{value}</div><div className={`stat-detail ${positive ? "good" : ""} ${warning ? "warning" : ""}`}>{detail}</div></div>; }
function Focus({ text, done = false }: { text: string; done?: boolean }) { return <div className="focus-item"><div className={`check ${done ? "done" : ""}`}>{done && <Check size={11} />}</div>{text}</div>; }
function Stage({ title, items }: { title: string; items: ApplicationCard[] }) { return <div className="stage"><div className="stage-title"><span>{title}</span><span className="count">{items.length}</span></div>{items.map((app) => <article className="job-card" key={app.id}><div className="job-line"><div className={`company-mark ${app.tone}`}>{app.initials}</div><div><div style={{ fontSize: 12, fontWeight: 800 }}>{app.company}</div><div className="company">{app.location}</div></div></div><div className="role">{app.role}</div><div className="card-meta"><span className="tag">{app.source}</span>{app.nextAction && <span className="tag">{app.nextAction}</span>}</div>{app.fitScore > 0 && <div className="fit"><span>{app.fitScore}% fit</span><div className="fit-bar"><div className="fit-fill" style={{ width: `${app.fitScore}%` }} /></div></div>}</article>)}</div>; }

function CaptureDialog({ onClose, onSave }: { onClose: () => void; onSave: (input: { company: string; role: string; source: string; location: string }) => void }) {
  const [company, setCompany] = useState(""); const [role, setRole] = useState(""); const [source, setSource] = useState("Direct"); const [location, setLocation] = useState(""); const [error, setError] = useState("");
  function submit(event: React.FormEvent) { event.preventDefault(); if (company.trim().length < 2 || role.trim().length < 2) return setError("Company and role are required."); onSave({ company: company.trim(), role: role.trim(), source, location: location.trim() }); }
  return <div className="modal-backdrop" role="presentation"><form className="modal" onSubmit={submit}><div className="modal-head"><div><h2 className="modal-title">Capture an opportunity</h2><p className="subhead" style={{ marginTop: 5 }}>Save the essentials now. Add materials and notes when you&apos;re ready.</p></div><button className="button secondary" type="button" aria-label="Close" onClick={onClose}><X size={15} /></button></div><div className="modal-body"><div className="form-grid"><div className="field"><label htmlFor="company">Company</label><input id="company" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="e.g. Vercel" autoFocus /></div><div className="field"><label htmlFor="role">Role</label><input id="role" value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g. Product Engineer" /></div><div className="field"><label htmlFor="source">Source</label><select id="source" value={source} onChange={(e) => setSource(e.target.value)}><option>Direct</option><option>Referral</option><option>LinkedIn</option><option>Recruiter</option><option>Community</option></select></div><div className="field"><label htmlFor="location">Location</label><input id="location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Remote, Austin, etc." /></div><div className="field full"><label htmlFor="url">Job URL <span style={{ color: "#94a3b8", fontWeight: 400 }}>(optional)</span></label><input id="url" placeholder="https://company.com/careers/role" /></div></div>{error && <p className="error">{error}</p>}</div><div className="modal-foot"><button type="button" className="button secondary" onClick={onClose}>Cancel</button><button className="button primary" type="submit"><Plus size={15} />Save opportunity</button></div></form></div>;
}

function TailorDialog({ onClose }: { onClose: () => void }) {
  const [resume, setResume] = useState("Product engineer with 5 years of experience building accessible React and TypeScript applications. Delivered customer-facing features, maintained APIs, and partnered closely with product design.");
  const [jobDescription, setJobDescription] = useState("We are looking for a frontend engineer with React, TypeScript, accessibility, design systems, testing, and product collaboration experience. You will build polished user interfaces and work with APIs.");
  const [result, setResult] = useState<TailoringResult | null>(null); const [error, setError] = useState("");
  function analyze() { setError(""); if (resume.length < 80 || jobDescription.length < 80) return setError("Add a little more context to both fields (80 characters minimum)."); setResult(analyzeTailoring(resume, jobDescription)); }
  return <div className="modal-backdrop" role="presentation"><section className="modal"><div className="modal-head"><div><h2 className="modal-title">Resume signal check</h2><p className="subhead" style={{ marginTop: 5 }}>A privacy-friendly first pass on alignment—always review for truth and context.</p></div><button className="button secondary" aria-label="Close" onClick={onClose}><X size={15} /></button></div><div className="modal-body">{!result ? <><div className="field"><label htmlFor="resume">Your resume text</label><textarea id="resume" value={resume} onChange={(e) => setResume(e.target.value)} /></div><div className="field" style={{ marginTop: 13 }}><label htmlFor="job">Job description</label><textarea id="job" value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} /></div>{error && <p className="error">{error}</p>}</> : <div className="analysis-layout"><div><div className="score">{result.score}%</div><div className="stat-detail" style={{ marginTop: 6 }}>Language alignment</div><button className="panel-action" style={{ padding: 0, marginTop: 13 }} onClick={() => setResult(null)}>Edit inputs</button></div><div><div className="field"><label>Matched signals</label><div className="keyword-list">{result.matched.map((item) => <span className="keyword" key={item}>{item}</span>) || <span className="subhead">No matches yet</span>}</div></div><div className="field" style={{ marginTop: 12 }}><label>Consider evidencing</label><div className="keyword-list">{result.missing.map((item) => <span className="keyword missing" key={item}>{item}</span>)}</div></div><ul className="recommendations">{result.recommendations.map((item) => <li key={item}>{item}</li>)}</ul></div></div>}</div><div className="modal-foot"><button className="button secondary" onClick={onClose}>Done</button>{!result && <button className="button primary" onClick={analyze}><Sparkles size={15} />Analyze alignment</button>}</div></section></div>;
}
