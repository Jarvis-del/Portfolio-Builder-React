// src/components/forms/SectionForms.jsx
import { Field, Text, Area, AvatarUpload, ImageUpload } from "./FormPrimitives.jsx";
import { emptyProject, emptyExperience, emptyEducation, emptyTestimonial } from "../../lib/store.js";

export function HeroFields({ data: d, set }) {
  return (
    <>
      <div className="two-col">
        <Field label="Full name">
          <Text value={d.name} placeholder="Ada Lovelace" onChange={(v) => set("name", v)} />
        </Field>
        <Field label="Role / title">
          <Text value={d.role} placeholder="Full-Stack Developer" onChange={(v) => set("role", v)} />
        </Field>
      </div>
      <Field label="Tagline" hint="One punchy line under your name.">
        <Text value={d.tagline} placeholder="I turn ideas into fast, reliable products." onChange={(v) => set("tagline", v)} />
      </Field>
      <div className="two-col">
        <Field label="Years of experience">
          <Text value={d.yearsExperience} placeholder="3" onChange={(v) => set("yearsExperience", v.replace(/[^0-9.]/g, ""))} />
        </Field>
        <Field label="Location">
          <Text value={d.location} placeholder="Bengaluru, India" onChange={(v) => set("location", v)} />
        </Field>
      </div>
      <Field label="Profile photo" hint="Optional — leave empty to use a generated initials avatar.">
        <AvatarUpload value={d.avatarDataUrl} onChange={(v) => set("avatarDataUrl", v)} />
      </Field>
    </>
  );
}

export function AboutFields({ data: d, set }) {
  return (
    <Field label="About you" hint="2–4 sentences. Talk about what you build and what drives you.">
      <Area
        value={d.about}
        rows={7}
        placeholder="I'm a developer who loves turning complex problems into simple, elegant products..."
        onChange={(v) => set("about", v)}
      />
    </Field>
  );
}

export function ContactFields({ data: d, set }) {
  return (
    <>
      <div className="two-col">
        <Field label="Email">
          <Text type="email" value={d.email} placeholder="you@example.com" onChange={(v) => set("email", v)} />
        </Field>
        <Field label="Phone">
          <Text type="tel" value={d.phone} placeholder="+91 90000 00000" onChange={(v) => set("phone", v)} />
        </Field>
      </div>
      <div className="two-col">
        <Field label="GitHub URL">
          <Text type="url" value={d.github} placeholder="https://github.com/username" onChange={(v) => set("github", v)} />
        </Field>
        <Field label="LinkedIn URL">
          <Text type="url" value={d.linkedin} placeholder="https://linkedin.com/in/username" onChange={(v) => set("linkedin", v)} />
        </Field>
      </div>
      <div className="two-col">
        <Field label="LeetCode URL (optional)">
          <Text type="url" value={d.leetcode} placeholder="https://leetcode.com/u/username" onChange={(v) => set("leetcode", v)} />
        </Field>
        <Field label="Twitter / X URL (optional)">
          <Text type="url" value={d.twitter} placeholder="https://x.com/username" onChange={(v) => set("twitter", v)} />
        </Field>
      </div>
      <Field label="Personal website (optional)">
        <Text type="url" value={d.website} placeholder="https://yoursite.com" onChange={(v) => set("website", v)} />
      </Field>
    </>
  );
}

export function SkillsFields({ data: d, set }) {
  const skills = (d.skills || "").split(",").map((s) => s.trim()).filter(Boolean);
  return (
    <>
      <Field label="Skills" hint="Comma-separated. E.g. React, Node.js, PostgreSQL, Figma">
        <Text value={d.skills} placeholder="React, TypeScript, Node.js, PostgreSQL" onChange={(v) => set("skills", v)} />
      </Field>
      {skills.length ? (
        <div className="tag-preview">
          {skills.map((s, i) => (
            <span className="chip" key={i}>{s}</span>
          ))}
        </div>
      ) : null}
    </>
  );
}

export function ProjectsFields({ data: d, set }) {
  const list = d.projects || [];
  function update(i, key, val) {
    const copy = list.slice();
    copy[i] = { ...copy[i], [key]: val };
    set("projects", copy);
  }
  function remove(i) {
    if (list.length <= 2) return;
    const copy = list.slice();
    copy.splice(i, 1);
    set("projects", copy);
  }
  function add() {
    set("projects", list.concat([emptyProject()]));
  }

  return (
    <>
      {list.map((p, i) => (
        <div className="repeat-card" key={p.id || i}>
          <div className="repeat-head">
            <span>Project {i + 1}{i < 2 ? " (required)" : ""}</span>
            {list.length > 2 ? (
              <button type="button" className="remove-link" onClick={() => remove(i)}>Remove</button>
            ) : null}
          </div>
          <Field label="Title">
            <Text value={p.title} placeholder="AI Resume Screener" onChange={(v) => update(i, "title", v)} />
          </Field>
          <Field label="Project image" hint="Optional — a screenshot or preview image of the project. Leave empty to use a generated gradient.">
            <ImageUpload value={p.imageDataUrl} onChange={(v) => update(i, "imageDataUrl", v)} label="image" />
          </Field>
          <Field label="Description">
            <Area value={p.description} rows={3} placeholder="What does it do, what problem does it solve, key results..." onChange={(v) => update(i, "description", v)} />
          </Field>
          <Field label="Tech used" hint="Comma-separated">
            <Text value={p.tech} placeholder="React, Node.js, MongoDB" onChange={(v) => update(i, "tech", v)} />
          </Field>
          <div className="two-col">
            <Field label="Live website link">
              <Text type="url" value={p.liveUrl} placeholder="https://project.vercel.app" onChange={(v) => update(i, "liveUrl", v)} />
            </Field>
            <Field label="GitHub link">
              <Text type="url" value={p.githubUrl} placeholder="https://github.com/you/project" onChange={(v) => update(i, "githubUrl", v)} />
            </Field>
          </div>
        </div>
      ))}
      <button type="button" className="add-link" onClick={add}>+ Add another project</button>
    </>
  );
}

export function ExperienceFields({ data: d, set }) {
  const list = d.experience || [];
  function update(i, key, val) {
    const copy = list.slice();
    copy[i] = { ...copy[i], [key]: val };
    set("experience", copy);
  }
  function remove(i) {
    const copy = list.slice();
    copy.splice(i, 1);
    set("experience", copy);
  }
  function add() {
    set("experience", list.concat([emptyExperience()]));
  }

  return (
    <>
      {list.map((x, i) => (
        <div className="repeat-card" key={x.id || i}>
          <div className="repeat-head">
            <span>Role {i + 1}</span>
            <button type="button" className="remove-link" onClick={() => remove(i)}>Remove</button>
          </div>
          <div className="two-col">
            <Field label="Role / Title">
              <Text value={x.role} placeholder="Software Engineer Intern" onChange={(v) => update(i, "role", v)} />
            </Field>
            <Field label="Company">
              <Text value={x.company} placeholder="Acme Corp" onChange={(v) => update(i, "company", v)} />
            </Field>
          </div>
          <Field label="Duration">
            <Text value={x.duration} placeholder="Jun 2025 – Present" onChange={(v) => update(i, "duration", v)} />
          </Field>
          <Field label="What you did" hint="One point per line.">
            <Area value={x.details} rows={4} placeholder={"Built X that improved Y by Z%\nShipped feature A used by B users"} onChange={(v) => update(i, "details", v)} />
          </Field>
        </div>
      ))}
      <button type="button" className="add-link" onClick={add}>+ Add another role</button>
    </>
  );
}

export function EducationFields({ data: d, set }) {
  const list = d.education || [];
  function update(i, key, val) {
    const copy = list.slice();
    copy[i] = { ...copy[i], [key]: val };
    set("education", copy);
  }
  function remove(i) {
    const copy = list.slice();
    copy.splice(i, 1);
    set("education", copy);
  }
  function add() {
    set("education", list.concat([emptyEducation()]));
  }

  return (
    <>
      {list.map((x, i) => (
        <div className="repeat-card" key={x.id || i}>
          <div className="repeat-head">
            <span>Education {i + 1}</span>
            <button type="button" className="remove-link" onClick={() => remove(i)}>Remove</button>
          </div>
          <Field label="Degree">
            <Text value={x.degree} placeholder="B.Tech, Computer Science" onChange={(v) => update(i, "degree", v)} />
          </Field>
          <div className="two-col">
            <Field label="Institution">
              <Text value={x.institution} placeholder="MIT Bengaluru" onChange={(v) => update(i, "institution", v)} />
            </Field>
            <Field label="Location">
              <Text value={x.location} placeholder="Bengaluru, India" onChange={(v) => update(i, "location", v)} />
            </Field>
          </div>
          <Field label="Duration">
            <Text value={x.duration} placeholder="2022 – 2026" onChange={(v) => update(i, "duration", v)} />
          </Field>
        </div>
      ))}
      <button type="button" className="add-link" onClick={add}>+ Add education</button>
    </>
  );
}

export function TestimonialsFields({ data: d, set }) {
  const list = d.testimonials || [];
  function update(i, key, val) {
    const copy = list.slice();
    copy[i] = { ...copy[i], [key]: val };
    set("testimonials", copy);
  }
  function remove(i) {
    const copy = list.slice();
    copy.splice(i, 1);
    set("testimonials", copy);
  }
  function add() {
    set("testimonials", list.concat([emptyTestimonial()]));
  }

  return (
    <>
      {list.length === 0 ? (
        <p className="hint" style={{ marginBottom: 14 }}>Optional — add a quote from a mentor, manager, or collaborator.</p>
      ) : null}
      {list.map((x, i) => (
        <div className="repeat-card" key={x.id || i}>
          <div className="repeat-head">
            <span>Testimonial {i + 1}</span>
            <button type="button" className="remove-link" onClick={() => remove(i)}>Remove</button>
          </div>
          <Field label="Quote">
            <Area value={x.quote} rows={3} placeholder="Working with them was..." onChange={(v) => update(i, "quote", v)} />
          </Field>
          <div className="two-col">
            <Field label="Name">
              <Text value={x.name} placeholder="Riya Sharma" onChange={(v) => update(i, "name", v)} />
            </Field>
            <Field label="Role">
              <Text value={x.role} placeholder="Engineering Manager, Acme" onChange={(v) => update(i, "role", v)} />
            </Field>
          </div>
        </div>
      ))}
      <button type="button" className="add-link" onClick={add}>+ Add testimonial</button>
    </>
  );
}

export const SECTION_FORM_MAP = {
  hero: HeroFields,
  about: AboutFields,
  contact: ContactFields,
  skills: SkillsFields,
  projects: ProjectsFields,
  experience: ExperienceFields,
  education: EducationFields,
  testimonials: TestimonialsFields
};
