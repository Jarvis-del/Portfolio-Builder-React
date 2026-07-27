// src/lib/pdfParse.js — client-side resume PDF text extraction + best-effort field parsing
import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

function fileToArrayBuffer(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function extractText(file) {
  const buf = await fileToArrayBuffer(file);
  const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
  let text = "";
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    text += content.items.map((it) => it.str).join(" ") + "\n";
  }
  return text;
}

function firstMatch(re, text) {
  const m = text.match(re);
  return m ? m[0] : "";
}

function guessName(text) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  for (let i = 0; i < Math.min(5, lines.length); i++) {
    const l = lines[i];
    if (l.length > 2 && l.length < 45 && !/@|http|\d{4,}/.test(l) && /^[A-Za-z.\s'-]+$/.test(l)) {
      return l;
    }
  }
  return "";
}

export function parseResumeText(text) {
  const flat = text.replace(/\s+/g, " ");
  const email = firstMatch(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/, flat);
  const phone = firstMatch(/(\+?\d[\d\s-]{8,14}\d)/, flat);
  const github = firstMatch(/https?:\/\/(www\.)?github\.com\/[A-Za-z0-9_-]+/i, flat);
  const linkedin = firstMatch(/https?:\/\/(www\.)?linkedin\.com\/in\/[A-Za-z0-9_-]+/i, flat);
  const leetcode = firstMatch(/https?:\/\/(www\.)?leetcode\.com\/[A-Za-z0-9_-]+/i, flat);
  const name = guessName(text);

  let skills = "";
  const skillsMatch = text.match(/skills[:\-\s]+([^\n]+(\n[^\n]+){0,2})/i);
  if (skillsMatch) skills = skillsMatch[1].replace(/\s{2,}/g, " ").trim();

  return { name, email, phone, github, linkedin, leetcode, skills, rawText: text.trim().slice(0, 6000) };
}

export async function parseResumeFile(file) {
  const text = await extractText(file);
  const parsed = parseResumeText(text);
  parsed.resumeDataUrl = await fileToDataUrl(file);
  parsed.resumeFileName = file.name;
  return parsed;
}
