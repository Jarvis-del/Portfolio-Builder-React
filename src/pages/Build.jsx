// src/pages/Build.jsx
import { useState, useRef } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import * as store from "../lib/store.js";
import { byId } from "../lib/templatesMeta.js";
import {
  HeroFields, AboutFields, ContactFields, SkillsFields,
  ProjectsFields, ExperienceFields, EducationFields, TestimonialsFields
} from "../components/forms/SectionForms.jsx";

const STEPS = [
  { key: "resume", title: "Upload your resume", sub: "Optional — I'll pull out your name, email, links and skills so you can just review them." },
  { key: "hero", title: "The hero section", sub: "This is the first thing anyone sees on your portfolio." },
  { key: "about", title: "About you", sub: "A short paragraph that gives people context." },
  { key: "contact", title: "Contact & socials", sub: "How people can find and reach you." },
  { key: "skills", title: "Skills", sub: "The technologies and tools you work with." },
  { key: "projects", title: "Projects", sub: "Your best work. At least 2 — each with a live link and a GitHub link." },
  { key: "experience", title: "Experience", sub: "Roles, internships, and where you've worked." },
  { key: "education", title: "Education", sub: "Degrees, institutions, and years." },
  { key: "testimonials", title: "Testimonials", sub: "Optional kind words from people you've worked with." },
  { key: "theme", title: "Choose a theme mode", sub: "You can change this anytime from the portfolio page too." },
  { key: "review", title: "Review & generate", sub: "Take one last look, then generate your portfolio." }
];

function ResumeStep({ data: d, applyParsed }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  async function onFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    setBusy(true);
    setStatus("Reading your PDF...");
    try {
      const { parseResumeFile } = await import("../lib/pdfParse.js");
      const parsed = await parseResumeFile(file);
      setStatus("Found it — prefilled name, contact info and skills where possible. Review each step and adjust anything.");
      applyParsed(parsed);
    } catch (err) {
      setStatus(`Couldn't read that PDF (${err?.message || "unknown error"}). No problem — just fill the form manually.`);
    }
    setBusy(false);
  }

  return (
    <div>
      <div className={"upload-box" + (d.resumeFileName ? " has-file" : "")} onClick={() => inputRef.current.click()}>
        <div className="up-title">{d.resumeFileName ? `Loaded: ${d.resumeFileName}` : "Click to upload your resume (PDF)"}</div>
        <div className="up-sub">{busy ? "Parsing..." : "We only read it in your browser — nothing is uploaded anywhere."}</div>
      </div>
      <input ref={inputRef} type="file" accept="application/pdf" className="sr-only" onChange={onFile} />
      <div className={"parse-status" + (status ? " show" : "")}>{status}</div>
      <p className="hint" style={{ marginTop: 18 }}>Prefer to type everything yourself? Just skip this step — click Continue.</p>
    </div>
  );
}

function ThemeStep({ meta, setMeta }) {
  const opts = [
    { id: "light", icon: "☀️", title: "Light", sub: "Bright background, dark text." },
    { id: "dark", icon: "🌙", title: "Dark", sub: "Dark background, light text." },
    { id: "auto", icon: "🌓", title: "Light + Dark (Auto)", sub: "Follows the visitor's system setting." }
  ];
  return (
    <div className="mode-select">
      {opts.map((o) => (
        <div
          key={o.id}
          className={"mode-opt" + (meta.mode === o.id ? " selected" : "")}
          onClick={() => setMeta({ ...meta, mode: o.id })}
        >
          <div className="mode-icon">{o.icon}</div>
          <h4>{o.title}</h4>
          <p>{o.sub}</p>
        </div>
      ))}
    </div>
  );
}

function ReviewStep({ data: d, meta, onSave, saved }) {
  const tpl = byId(meta.template);
  const row = (label, val) => (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--app-border)", fontSize: 14 }}>
      <span style={{ color: "var(--app-text-dim)" }}>{label}</span>
      <span style={{ fontWeight: 600, maxWidth: "60%", textAlign: "right" }}>{val || "—"}</span>
    </div>
  );
  return (
    <div>
      {row("Template", `${tpl.name} (${meta.mode})`)}
      {row("Name", d.name)}
      {row("Role", d.role)}
      {row("Projects filled", `${(d.projects || []).filter((p) => p.title).length} of ${(d.projects || []).length}`)}
      {row("Experience entries", (d.experience || []).filter((x) => x.role).length)}
      {row("Skills", (d.skills || "").split(",").filter(Boolean).length)}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 22 }}>
        <button type="button" className="btn btn-primary" onClick={onSave}>
          💾 Save Portfolio
        </button>
        {saved ? <span style={{ color: "var(--app-accent-2)", fontSize: 13.5, fontWeight: 600 }}>✓ Saved to your browser</span> : null}
      </div>
      <p className="hint" style={{ marginTop: 18 }}>
        Save keeps everything you've filled in so far. You can edit every section directly on the
        portfolio page afterwards — no need to redo this form.
      </p>
    </div>
  );
}

export default function Build() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const template = params.get("template") || "aurora";

  const [data, setData] = useState(() => store.getData() || store.defaultData());
  const [meta, setMeta] = useState(() => ({ ...store.getMeta(), template, mode: byId(template).defaultMode }));
  const [step, setStep] = useState(0);
  const [saved, setSaved] = useState(false);

  function set(key, val) {
    setData((d) => ({ ...d, [key]: val }));
  }

  function saveProgress() {
    store.setData(data);
    store.setMeta(meta);
    setSaved(true);
    window.clearTimeout(window.__pfSaveTimer);
    window.__pfSaveTimer = window.setTimeout(() => setSaved(false), 2200);
  }

  function applyParsed(parsed) {
    setData((d) => {
      const c = { ...d };
      if (parsed.name && !c.name) c.name = parsed.name;
      if (parsed.email) c.email = parsed.email;
      if (parsed.phone) c.phone = parsed.phone;
      if (parsed.github) c.github = parsed.github;
      if (parsed.linkedin) c.linkedin = parsed.linkedin;
      if (parsed.leetcode) c.leetcode = parsed.leetcode;
      if (parsed.skills && !c.skills) c.skills = parsed.skills;
      if (parsed.resumeDataUrl) { c.resumeDataUrl = parsed.resumeDataUrl; c.resumeFileName = parsed.resumeFileName; }
      return c;
    });
  }

  function next() {
    store.setData(data);
    store.setMeta(meta);
    if (step < STEPS.length - 1) setStep(step + 1);
  }
  function back() {
    if (step > 0) setStep(step - 1);
  }
  function generate() {
    store.setData(data);
    store.setMeta(meta);
    navigate("/portfolio");
  }

  const s = STEPS[step];
  let body = null;
  if (s.key === "resume") body = <ResumeStep data={data} applyParsed={applyParsed} />;
  else if (s.key === "hero") body = <HeroFields data={data} set={set} />;
  else if (s.key === "about") body = <AboutFields data={data} set={set} />;
  else if (s.key === "contact") body = <ContactFields data={data} set={set} />;
  else if (s.key === "skills") body = <SkillsFields data={data} set={set} />;
  else if (s.key === "projects") body = <ProjectsFields data={data} set={set} />;
  else if (s.key === "experience") body = <ExperienceFields data={data} set={set} />;
  else if (s.key === "education") body = <EducationFields data={data} set={set} />;
  else if (s.key === "testimonials") body = <TestimonialsFields data={data} set={set} />;
  else if (s.key === "theme") body = <ThemeStep meta={meta} setMeta={setMeta} />;
  else if (s.key === "review") body = <ReviewStep data={data} meta={meta} onSave={saveProgress} saved={saved} />;

  let canContinue = true;
  if (s.key === "hero") canContinue = !!(data.name && data.role);
  if (s.key === "projects") canContinue = (data.projects || []).slice(0, 2).every((p) => p.title);

  return (
    <div className="app-shell">
      <div className="container">
        <header className="topbar">
          <Link className="brand" to="/"><span className="brand-mark" />Portfolio Studio</Link>
          <div className="topbar-actions">
            <span className="tpl-tag">{byId(meta.template).name} template</span>
          </div>
        </header>
      </div>

      <div className="wizard-wrap">
        <div className="wizard-steps">
          {STEPS.map((st, i) => (
            <motion.div
              key={i}
              className={"dot" + (i === step ? " active" : i < step ? " done" : "")}
              layout
              transition={{ duration: 0.25 }}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={s.key}
            className="step-panel active"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="step-head">
              <div className="step-index">Step {step + 1} of {STEPS.length}</div>
              <h2>{s.title}</h2>
              <p>{s.sub}</p>
            </div>
            {body}
          </motion.div>
        </AnimatePresence>

        <div className="wizard-nav">
          <button className="btn btn-ghost" onClick={back} disabled={step === 0}>Back</button>
          {step < STEPS.length - 1 ? (
            <button className="btn btn-primary" onClick={next} disabled={!canContinue}>Continue</button>
          ) : (
            <button className="btn btn-primary" onClick={generate}>Generate my portfolio →</button>
          )}
        </div>
      </div>
    </div>
  );
}
