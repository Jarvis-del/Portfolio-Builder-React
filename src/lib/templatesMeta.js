// src/lib/templatesMeta.js — registry of the 6 portfolio templates
export const TEMPLATES = [
  {
    id: "aurora",
    name: "Aurora",
    tag: "Bold & luminous",
    desc: "Deep space canvas with a violet-teal glow and a drifting particle field. Built for engineers who want their work to feel like a launch sequence.",
    defaultMode: "dark",
    swatch: ["#0a0a0f", "#7c5cff", "#29e0c8"],
    bg: "particles"
  },
  {
    id: "blueprint",
    name: "Blueprint",
    tag: "Precise & technical",
    desc: "Grid-paper structure, coordinate labels, ink-blue accents. For builders who think in systems and specs.",
    defaultMode: "light",
    swatch: ["#f5f6f2", "#1d4ed8", "#e0622a"],
    bg: "grid"
  },
  {
    id: "nocturne",
    name: "Nocturne",
    tag: "Quiet & editorial",
    desc: "Near-black with a warm gold rule and serif display type. For senior, research-driven, understated work.",
    defaultMode: "dark",
    swatch: ["#0d0d12", "#c9a24b", "#eae6df"],
    bg: "aurora-glow"
  },
  {
    id: "citrus",
    name: "Citrus",
    tag: "Playful & punchy",
    desc: "Cream paper, sticker-style tags, citrus color blocks that drift and tilt. For product & design folks who want energy on the page.",
    defaultMode: "light",
    swatch: ["#fff9f0", "#ff5b39", "#2ec4b6"],
    bg: "blobs"
  },
  {
    id: "monolith",
    name: "Monolith",
    tag: "Brutalist & loud",
    desc: "Stark black and white, oversized stacked type, one acid-lime accent, animated scan line. For work that doesn't ask permission.",
    defaultMode: "dark",
    swatch: ["#000000", "#d4ff00", "#ffffff"],
    bg: "scanlines"
  },
  {
    id: "linen",
    name: "Linen",
    tag: "Warm & literary",
    desc: "Cream linen paper, serif headers, a soft forest-green accent and a gentle floating-grain texture. For writers, researchers and thoughtful builders.",
    defaultMode: "light",
    swatch: ["#f6f1e7", "#3f6b52", "#b5502f"],
    bg: "grain"
  }
];

export function byId(id) {
  return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
}
