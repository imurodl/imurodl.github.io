export type ProjectGroup = "study" | "products" | "tools";

export type Project = {
  slug: string;
  name: string;
  group: ProjectGroup;
  url: string;
  summary: string;
  description: string[];
  stack: string[];
  source?: string;
};

export const groups: { id: ProjectGroup; label: string; note: string }[] = [
  {
    id: "study",
    label: "study",
    note: "Study tools I built for my own learning, mostly Korean.",
  },
  {
    id: "products",
    label: "products",
    note: "Apps and client work, live with real users or built as demos.",
  },
  {
    id: "tools",
    label: "tools",
    note: "Open-source developer tools.",
  },
];

export const projects: Project[] = [
  {
    slug: "ssok",
    name: "Ssok",
    group: "study",
    url: "https://ssok.murod.me",
    summary: "TOPIK II vocabulary trainer: 1,500 words in 50 days.",
    description: [
      "A vocabulary trainer built around the 쏙쏙 TOPIK II word book. Each day's words go through flashcards, quizzes, typing and sentence drills, then come back on a spaced-review schedule.",
      "Meanings are in English and Uzbek, every word has recorded audio, and the app keeps working offline. Signing in with Google syncs progress across devices and lets you build your own decks.",
    ],
    stack: ["JavaScript", "PWA", "Supabase"],
  },
  {
    slug: "sokdok",
    name: "Sokdok",
    group: "study",
    url: "https://sokdok.murod.me",
    summary: "A reading gym for Korean: measure your speed, train it, watch it climb.",
    description: [
      "Sokdok turns \"read Korean faster\" into a loop you can measure. You read leveled texts, it records words per minute and comprehension, and you re-read against the clock.",
      "Words you do not know go into a bank and are drilled until you recognise them instantly. A separate language service splits Korean text into words for the reader.",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "Kiwi"],
    source: "https://github.com/imurodl/sokdok",
  },
  {
    slug: "maltil",
    name: "Maltil",
    group: "study",
    url: "https://maltil.murod.me",
    summary: "Korean grammar taught in Uzbek, with drills and spaced review.",
    description: [
      "A Korean grammar course for Uzbek speakers. Each grammar point is explained in Uzbek and practised with conjugation drills and fill-in-the-blank tests.",
      "Finished points return on a spaced-review schedule so they stay learned.",
    ],
    stack: ["Next.js", "TypeScript", "Zustand", "Tailwind CSS"],
  },
  {
    slug: "malmat",
    name: "Malmat",
    group: "study",
    url: "https://malmat.murod.me",
    summary: "300 Korean idioms in 30 units, from dialogue to spaced review.",
    description: [
      "A course of 300 Korean idioms across 30 units. Each unit starts with a dialogue where the idioms can be tapped for their meaning, then moves to study cards, a matching game and quizzes.",
      "Idioms you have studied come back through spaced repetition.",
    ],
    stack: ["Next.js", "TypeScript", "Zustand", "Tailwind CSS"],
  },
  {
    slug: "grammar55",
    name: "Grammar 55",
    group: "study",
    url: "https://grammar55.murod.me",
    summary: "55 essential Korean grammar points with exercises.",
    description: [
      "Fifty-five core Korean grammar points, each with an explanation, practice exercises and spaced repetition for review.",
    ],
    stack: ["Next.js", "TypeScript", "Python"],
  },
  {
    slug: "korean-grammar",
    name: "Korean Grammar",
    group: "study",
    url: "https://korean-grammar.murod.me",
    summary: "Learn, drill and retain TOPIK grammar patterns.",
    description: [
      "A study tool for the grammar patterns that appear in TOPIK. You learn a pattern, drill it, and the tool brings it back until it sticks.",
    ],
    stack: ["JavaScript", "Python"],
  },
  {
    slug: "koreadrive",
    name: "KoreaDrive",
    group: "study",
    url: "https://koreadrive.murod.me",
    summary: "Practice for the Korean driving licence written test.",
    description: [
      "Question decks for the written part of the Korean driving licence test, built as an installable app that works offline.",
    ],
    stack: ["JavaScript", "PWA"],
  },
  {
    slug: "takhetek",
    name: "Takhetek",
    group: "products",
    url: "https://takhetek.murod.me",
    summary: "Finds the Korean government benefits you qualify for.",
    description: [
      "딱혜택 matches people with Korean government subsidies and welfare programmes. You describe your situation, and it finds the benefits that fit and explains how to apply.",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "LLM"],
  },
  {
    slug: "uzrate",
    name: "UzRate",
    group: "products",
    url: "https://uzrate.murod.me",
    summary: "Compares won-to-sum remittance rates across transfer apps.",
    description: [
      "Around 100,000 Uzbek citizens work in South Korea and send money home. UzRate shows the KRW to UZS rate of every major remittance app side by side, so they can see which app is cheapest right now.",
    ],
    stack: ["Astro", "React", "TypeScript", "Cloudflare Pages"],
  },
  {
    slug: "frenchora",
    name: "Frenchora",
    group: "products",
    url: "https://tcflow.murod.me",
    summary: "Exam prep for TCF Canada, with AI-graded writing.",
    description: [
      "A preparation platform for the TCF Canada French exam. It has practice tests for listening and reading, study material for speaking and writing, and tracks results over time.",
      "Written answers are graded by AI against the exam's own criteria.",
    ],
    stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL"],
  },
  {
    slug: "repitch",
    name: "Re:Pitch",
    group: "products",
    url: "https://repitch.murod.me",
    summary: "Influencer marketing where creators pitch to brands.",
    description: [
      "A reverse-proposal platform for influencer marketing: instead of brands searching for creators, creators send proposals to brands. Built as the demo for a startup competition.",
    ],
    stack: ["React", "TypeScript", "Vite"],
    source: "https://github.com/imurodl/repitch",
  },
  {
    slug: "poolim",
    name: "Poolim",
    group: "products",
    url: "https://politech.murod.me",
    summary: "AI election consulting platform for candidates.",
    description: [
      "풀림 (POOLIM) is a consulting platform for election candidates, covering campaign ideas through voter analysis. I worked on its frontend.",
    ],
    stack: ["Next.js", "React Query", "Recharts"],
  },
  {
    slug: "solven",
    name: "Solven",
    group: "products",
    url: "https://solven.uz",
    summary: "Car marketplace for buying and selling cars in Korea.",
    description: [
      "A marketplace for new and used cars in South Korea. Buyers browse listings, compare prices and contact verified agents.",
    ],
    stack: ["NestJS", "GraphQL", "MongoDB", "Next.js"],
    source: "https://github.com/imurodl/solven",
  },
  {
    slug: "amaya",
    name: "Amaya",
    group: "products",
    url: "https://amaya.uz",
    summary: "Online store for a specialty coffee roaster.",
    description: [
      "The storefront and admin for Amaya Roasting Co., a specialty coffee roaster: products, orders and store management.",
    ],
    stack: ["Express", "MongoDB", "React", "TypeScript"],
    source: "https://github.com/imurodl/coffee",
  },
  {
    slug: "kstream",
    name: "kstream",
    group: "products",
    url: "https://stream.murod.me",
    summary: "Streaming platform for Korean dramas.",
    description: [
      "A streaming site for Korean dramas with its own video player.",
    ],
    stack: ["Vue 3", "TypeScript", "Video.js"],
    source: "https://github.com/imurodl/kstream",
  },
  {
    slug: "tmux-voice",
    name: "tmux-voice",
    group: "tools",
    url: "https://murod.me/tmux-voice/",
    summary: "Push-to-talk dictation for Claude Code and Codex in tmux.",
    description: [
      "Hold a key, speak, and the text lands in the coding agent running in your tmux pane. It handles English, Uzbek and Korean mixed in one sentence, learns each project's vocabulary, and can read the agent's replies aloud.",
    ],
    stack: ["Python", "macOS", "tmux"],
    source: "https://github.com/imurodl/tmux-voice",
  },
  {
    slug: "shum",
    name: "shum",
    group: "tools",
    url: "https://shum.murod.me",
    summary: "Safe, recoverable Docker Compose upgrades on remote hosts.",
    description: [
      "A command-line tool for upgrading Docker Compose services on servers reached over SSH, with a way back when an upgrade goes wrong.",
      "It is built to be driven by AI coding agents: every command can answer in JSON and errors carry stable codes.",
    ],
    stack: ["Go", "Docker Compose", "SSH"],
    source: "https://github.com/imurodl/shum",
  },
  {
    slug: "pretext-flow",
    name: "Pretext Flow",
    group: "tools",
    url: "https://murod.me/pretext-flow/",
    summary: "Draw shapes and watch text flow around them.",
    description: [
      "An interactive typographic art generator. You draw shapes on a canvas and the text reflows around them in real time.",
    ],
    stack: ["TypeScript", "Pretext"],
    source: "https://github.com/imurodl/pretext-flow",
  },
];

export const hostOf = (url: string) =>
  url.replace(/^https?:\/\//, "").replace(/\/$/, "");
