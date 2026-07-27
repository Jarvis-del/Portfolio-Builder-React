// src/lib/store.js — localStorage persistence layer + data schema
const DATA_KEY = "pf_data_v1";
const META_KEY = "pf_meta_v1";

export function uid() {
  return Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
}

export function emptyProject() {
  return { id: uid(), title: "", description: "", tech: "", liveUrl: "", githubUrl: "", imageDataUrl: "" };
}
export function emptyExperience() {
  return { id: uid(), role: "", company: "", duration: "", details: "" };
}
export function emptyEducation() {
  return { id: uid(), degree: "", institution: "", duration: "", location: "" };
}
export function emptyTestimonial() {
  return { id: uid(), quote: "", name: "", role: "" };
}

export function defaultData() {
  return {
    name: "",
    role: "",
    tagline: "",
    yearsExperience: "1",
    location: "",
    about: "",
    avatarDataUrl: "",
    resumeDataUrl: "",
    resumeFileName: "",
    email: "",
    phone: "",
    github: "",
    linkedin: "",
    leetcode: "",
    twitter: "",
    website: "",
    skills: "",
    projects: [emptyProject(), emptyProject()],
    experience: [emptyExperience()],
    education: [emptyEducation()],
    testimonials: []
  };
}

export function defaultMeta() {
  return { template: "aurora", mode: "dark" };
}

export function getData() {
  try {
    const raw = localStorage.getItem(DATA_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setData(data) {
  localStorage.setItem(DATA_KEY, JSON.stringify(data));
}

export function getMeta() {
  try {
    const raw = localStorage.getItem(META_KEY);
    return raw ? Object.assign(defaultMeta(), JSON.parse(raw)) : defaultMeta();
  } catch {
    return defaultMeta();
  }
}

export function setMeta(meta) {
  localStorage.setItem(META_KEY, JSON.stringify(meta));
}

export function clearAll() {
  localStorage.removeItem(DATA_KEY);
  localStorage.removeItem(META_KEY);
}

export function hasPortfolio() {
  const d = getData();
  return !!(d && d.name);
}
