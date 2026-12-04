/**
 * Products built and owned by Ruyalab. Every claim here comes from the
 * product's own repository documentation or its public site: features that
 * are planned are described as planned, and nothing in development is
 * presented as launched.
 *
 * Screenshots are real captures of each product's public site or app store
 * listing (public/products/<slug>/). Products without a public interface yet
 * use procedural artwork instead of an invented UI.
 */

import type { ArtMotif } from "@/components/products/ProductArt";

export type StoryStep = {
  title: string;
  body: string;
  /** A real capture, or an index into the product's art-driven stage graphic. */
  visual: ProductShot | { kind: "stage"; stage: number };
};

export type ProductStage = "live" | "development" | "prototype" | "early";

export type ProductShot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** "site" = desktop capture, "phone" = tall mobile/app capture. */
  kind: "site" | "phone" | "art";
  caption: string;
};

export type ProductTheme = {
  /** Panel colour behind the visual. */
  bg: string;
  /** Text/lines on the panel. */
  ink: string;
  /** Accent used for status dots, rules and highlights. */
  acc: string;
};

export type Product = {
  slug: string;
  index: string;
  name: string;
  category: string;
  /** One-line description used on the homepage. */
  description: string;
  /** Short positioning line for the detail hero. */
  tagline: string;
  stage: ProductStage;
  /** Human status label, e.g. "Live" or "In development". */
  status: string;
  /** One sentence on where the product actually is today. */
  statusNote: string;
  liveUrl?: string;
  /** Label for the outbound link; reflects what the visitor will find there. */
  liveLabel?: string;
  theme: ProductTheme;
  /** Homepage visual: a real capture, or procedural art when none exists. */
  /** Homepage and hero visual: original art drawn for the product (see ProductArt). */
  cover: { kind: "procedural"; motif: ArtMotif };
  /** Flagships only: a step-by-step story with a sticky visual. */
  story?: { title: string; intro: string; steps: StoryStep[] };
  intro: string;
  problem: string;
  solution: string;
  features: { title: string; body: string }[];
  shots: ProductShot[];
  stack: string[];
  engineering: string[];
  /** Milestones in order; `state` is honest about what is done. */
  milestones: { label: string; state: "done" | "current" | "next" }[];
};

const site = (slug: string, name: string): ProductShot => ({
  src: `/products/${slug}/site-1600.webp`,
  alt: `The ${name} public website, captured in December 2026`,
  width: 1600,
  height: 1000,
  kind: "site",
  caption: "Public product site",
});

const mobile = (slug: string, name: string): ProductShot => ({
  src: `/products/${slug}/mobile-600.webp`,
  alt: `The ${name} website on a phone-sized screen`,
  width: 600,
  height: 1298,
  kind: "phone",
  caption: "On a phone",
});

export const products: Product[] = [
  {
    slug: "webmonitor",
    index: "01",
    name: "WebMonitor",
    category: "Website monitoring & infrastructure intelligence",
    description:
      "Monitor website uptime, performance and infrastructure health through one platform.",
    tagline: "Know the moment your sites slow down or go dark.",
    stage: "live",
    status: "Live",
    statusNote:
      "Live with a free Basic plan and a Pro tier on request. The Android app is in early access; Google Play and the App Store are on the way.",
    liveUrl: "https://webmonitor.ruyalab.com/",
    liveLabel: "Open WebMonitor",
    theme: { bg: "#ffd000", ink: "#0b0b0d", acc: "#2f45ff" },
    cover: { kind: "procedural", motif: "pulse" },
    story: {
      title: "Release Radar",
      intro: "Outside scanners guess. WebMonitor's integration runs inside each site, so it knows the exact version — and follows every security release until each site is patched.",
      steps: [
        { title: "Before the release", body: "A security release is announced. WebMonitor matches it to the exact PHP, Node.js, WordPress or Next.js version each site runs, and sends the mitigation to apply now, plus the release time.", visual: { kind: "stage", stage: 0 } },
        { title: "Release day", body: "The moment the fix ships, each affected site gets the exact version to install. Sites whose settings rule the issue out are marked not exposed, so teams fix what matters first.", visual: { kind: "stage", stage: 1 } },
        { title: "After the upgrade", body: "One-minute checks see the new version live and confirm it — with how long patching took. Agencies get a fleet view and a PDF patch report for clients.", visual: { kind: "stage", stage: 2 } },
      ],
    },
    intro:
      "WebMonitor watches WordPress, Laravel, Next.js and PHP websites around the clock: real response times, downtime incidents, errors, security and SEO health, on the web and on a phone.",
    problem:
      "Teams run WordPress, Laravel, Next.js and plain PHP sites side by side, and too often hear a site is slow or down from a customer. A basic uptime ping says a site answered — not whether it is healthy, patched or about to run out of disk.",
    solution:
      "A small integration for each platform — a WordPress plugin, an npm package, Composer packages for Laravel and CodeIgniter, or one endpoint for anything else — reports health from inside the site. Every site is checked every minute; downtime opens an incident and a push alert. Every number comes from a real check: when something can't be measured, it says so instead of guessing.",
    features: [
      { title: "One-minute checks", body: "Real round-trip response times from our server, with failures re-checked before an outage is recorded." },
      { title: "Downtime incidents", body: "An incident opens the moment a site stops answering and closes when it recovers — with the exact error and a root-cause hint." },
      { title: "Security & SEO health", body: "SSL status, outdated plugins, missing descriptions, heading structure and alt text, turned into a fix checklist." },
      { title: "Release Radar (Pro)", body: "PHP, Node.js, WordPress and Next.js security releases matched to each site's exact version, followed until each site is patched." },
      { title: "Server agent (Pro)", body: "One command on a VPS: CPU and memory per process, disks and inodes, request floods and attack attempts per IP from server logs." },
      { title: "Client-ready reports (Pro)", body: "A PDF per site with uptime, speed, SSL and vulnerabilities by CVSS — and exactly what was and was not assessed." },
    ],
    shots: [site("webmonitor", "WebMonitor"), mobile("webmonitor", "WebMonitor")],
    stack: ["WordPress plugin", "npm package for Next.js", "Composer packages (Laravel, CodeIgniter)", "Server agent", "Web dashboard", "Android app"],
    engineering: [
      "Integrations run inside each site, so versions and settings are read, not guessed from outside.",
      "Unmeasured values are shown as unknown — never as a passing score.",
      "Vulnerabilities are matched against the CVE List and OSV.dev, each with a CVSS score and the fixing version.",
      "Works alongside RuyaShield: open security findings sit next to each site's uptime.",
    ],
    milestones: [
      { label: "Monitoring core and incidents", state: "done" },
      { label: "Platform integrations (WordPress, Next.js, Laravel, PHP)", state: "done" },
      { label: "Pro: Release Radar, server agent, reports", state: "done" },
      { label: "Android early access (v1.5.1)", state: "current" },
      { label: "Google Play and App Store", state: "next" },
    ],
  },
  {
    slug: "ruyashield",
    index: "02",
    name: "RuyaShield",
    category: "Website security intelligence",
    description:
      "An emerging security product helping website owners identify and manage security risks — and prove each fix.",
    tagline: "Find the real risk. Prove the fix.",
    stage: "development",
    status: "In development",
    statusNote:
      "In active development. The platform runs a small set of non-intrusive posture checks today; dependency, secret and repository scanning are planned and are not claimed yet.",
    liveUrl: "https://ruyashield.ruyalab.com/",
    liveLabel: "Preview the product site",
    theme: { bg: "#0b0b0d", ink: "#f3f2ee", acc: "#8f5bff" },
    cover: { kind: "procedural", motif: "shield" },
    intro:
      "RuyaShield checks the websites an organisation is authorised to test, explains each finding with cited evidence, and only calls something fixed after an independent re-test passes.",
    problem:
      "Security tools tend to produce long lists of alerts without context, and a ticket marked “done” rarely proves a fix actually worked. Agencies and small teams need to know which risks are real, who owns them, and whether the fix held.",
    solution:
      "Ownership comes first: an asset must pass DNS or hosted-file verification before anything runs against it. Checks are non-intrusive and scoped, repeat sightings collapse into one finding, an AI assistant explains findings with labelled evidence, and a finding only resolves when a re-test verifies it.",
    features: [
      { title: "Verified scope", body: "Testing only runs against assets whose ownership is verified by DNS TXT record or a hosted file." },
      { title: "Posture checks", body: "TLS certificate expiry, HTTP security headers, SPF/DMARC email posture and CAA records — the checks that exist today." },
      { title: "One finding per problem", body: "Repeat sightings are deduplicated with an occurrence history, then prioritised, assigned and triaged by people." },
      { title: "Evidence-bound AI", body: "The Zealot assistant explains findings citing stored evidence. AI suggestions are labelled and never change a finding's status." },
      { title: "Verification before “fixed”", body: "Failed, inconclusive and not-run results are never shown as passed; only a verified re-test resolves a finding." },
      { title: "Tamper-evident audit", body: "A hash-chained audit log and multi-tenant isolation enforced at the database with row-level security." },
    ],
    shots: [site("ruyashield", "RuyaShield"), mobile("ruyashield", "RuyaShield")],
    stack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL with row-level security", "Outbox worker", "OIDC sign-in"],
    engineering: [
      "Fail closed: a check that could not observe something returns an error, never “no findings”.",
      "Every network hop goes through a scope guard; exploit payloads are catalogued as prohibited and never executed.",
      "Evidence is stored without the secret — hashes, redacted prefixes and line numbers.",
      "RuyaShield proposes changes for review; it never merges or deploys on its own.",
    ],
    milestones: [
      { label: "Tenancy, ownership verification and audit", state: "done" },
      { label: "Assessments, findings and triage", state: "done" },
      { label: "AI explanations, verification and WebMonitor link", state: "current" },
      { label: "Dependency, secret and repository scanners", state: "next" },
    ],
  },
  {
    slug: "ruyaflow",
    index: "03",
    name: "RuyaFlow",
    category: "Workflow & project management",
    description:
      "Streamlining website project workflows and collaboration — every page tracked from design to launch on evidence, not “nearly done”.",
    tagline: "Ship websites on evidence, not on “nearly done”.",
    stage: "prototype",
    status: "Prototype · in development",
    statusNote:
      "The MVP core is being built and tested ahead of a first pilot agency. The public site takes demo requests; the product is not generally available.",
    liveUrl: "https://ruyaflow.ruyalab.com/",
    liveLabel: "Visit the product site",
    theme: { bg: "#f4efe4", ink: "#0b0b0d", acc: "#f24426" },
    cover: { kind: "procedural", motif: "flow" },
    intro:
      "RuyaFlow is a table-first website delivery workspace for agencies. It tracks every page of a client website from design to launch: each stage has a gate, every bug has an owner, and approvals are tied to the exact version the client saw.",
    problem:
      "Website delivery spans designers, developers, QA, SEO and clients. Status lives in scattered tools, progress is self-reported, missing content surfaces late, and “done” often means someone said so — not that the page was tested and approved.",
    solution:
      "A page register shows each page's owner, stage, defects and approval in one table. Stage gates explain what is still failing, exceptions need an auditable approval, and a new version automatically invalidates old client approvals.",
    features: [
      { title: "Page register", body: "Import a sitemap, give every page a key and owner, then filter, sort and share the view by URL." },
      { title: "Gated stages", body: "Design → Development → QA → Internal review → Done, with failing criteria explained and backward moves requiring a reason." },
      { title: "A real bug sheet", body: "Severity, steps, attachments, owners, retests and a per-bug history from the audit log." },
      { title: "QA sign-off checklist", body: "Nine checks per page; failed or skipped checks need a note, and a new build resets them." },
      { title: "Version-bound approvals", body: "Client approvals belong to a specific version — a new version asks for review again." },
      { title: "Audit trail", body: "Every material change is logged in the same transaction, with tenant-isolation tests." },
    ],
    shots: [site("ruyaflow", "RuyaFlow"), mobile("ruyaflow", "RuyaFlow")],
    stack: ["Next.js 16", "React 19", "Tailwind CSS 4", "PostgreSQL 18", "Drizzle ORM", "Better Auth", "Vitest"],
    engineering: [
      "Evidence over assertion: reported progress and verified results are stored separately.",
      "AI will recommend, never approve — planned AI suggestions must cite evidence and can't waive a gate.",
      "Strict TypeScript, pinned dependencies and a dedicated test database.",
    ],
    milestones: [
      { label: "Foundation: auth, organisations, design system", state: "done" },
      { label: "MVP core: register, gates, bug sheet, approvals", state: "current" },
      { label: "Public site and demo booking", state: "current" },
      { label: "Pilot with a first agency", state: "next" },
    ],
  },
  {
    slug: "rugo",
    index: "04",
    name: "Rugo",
    category: "Voice-first service assistant",
    description:
      "India-first, voice-first service execution: ask for what you need by talking, and Rugo coordinates it — with a person in the loop.",
    tagline: "Just ask Rugo.",
    stage: "early",
    status: "Early stage",
    statusNote:
      "In development and not taking requests yet. A live voice assistant, operator console and customer app are being built and tested before a first pilot.",
    theme: { bg: "#ff4b2b", ink: "#0b0b0d", acc: "#ffd000" },
    cover: { kind: "procedural", motif: "voice" },
    intro:
      "Rugo helps people find services and businesses, compare options and get everyday tasks done through natural conversation. The core asset is an evidence-backed task record, not a chatbot: a human operator can run every step, and AI automates steps as they prove reliable.",
    problem:
      "Arranging everyday services — a repair, a local business, a simple question to a shop — still means searching, calling around and chasing replies. Assistants that “handle it” often claim bookings or prices they never confirmed.",
    solution:
      "A caller speaks to Rugo. It records the need, can search local businesses and relay only the facts the search returns, and hands anything it cannot verify to a person at Rugo, who follows up in the app. It never claims a provider was contacted, a booking made or a payment taken without verified confirmation.",
    features: [
      { title: "Voice-first intake", body: "A live voice assistant takes the request in conversation; the app shows the same request and its updates." },
      { title: "Local business search", body: "Compares a few local options aloud using only returned facts — rating, reviews, open now — and says where they came from." },
      { title: "Ask the shop for me", body: "A caller's confirmed question is passed to a person at Rugo, who calls the business and records the answer." },
      { title: "Operator console", body: "Every request, quote and approval can be handled by a person, with audit history and alerts." },
      { title: "Consent and privacy", body: "Consent before storing details; requests to copy, correct or delete data are built in." },
    ],
    shots: [],
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Drizzle ORM", "pg-boss worker", "Voice gateway", "Expo (Android first)"],
    engineering: [
      "Business rules live in a framework-free core package; vendors sit behind adapters, simulated first.",
      "Discovered, contacted, confirmed, booked and completed are always distinct states.",
      "Caller ID alone is never treated as authentication; approval comes before anything chargeable.",
    ],
    milestones: [
      { label: "Request records, consent and operator console", state: "done" },
      { label: "Live voice assistant and local search", state: "current" },
      { label: "Customer app (Android first)", state: "current" },
      { label: "First city pilot", state: "next" },
    ],
  },
  {
    slug: "talkel",
    index: "05",
    name: "Talkel",
    category: "AI English speaking coach",
    description:
      "An AI-powered conversation partner for practising English through realistic voice conversations — then seeing exactly what to fix.",
    tagline: "Practise the conversation you're scared of — before it's real.",
    stage: "live",
    status: "Live",
    statusNote: "Live on the web and on Google Play, with ten free minutes of practice every day.",
    liveUrl: "https://talkel.ruyalab.com/",
    liveLabel: "Open Talkel",
    theme: { bg: "#2f45ff", ink: "#ffffff", acc: "#ffd000" },
    cover: { kind: "procedural", motif: "call" },
    story: {
      title: "One call, start to finish",
      intro: "Real screens from the Talkel app, in the order you'd use them.",
      steps: [
        { title: "Pick the moment", body: "Choose an open practice scenario or one of eleven missions — a job interview, a raise, a visa interview — and set the pressure from one to five.", visual: { src: "/products/talkel/mission-600.webp", alt: "Talkel mission selection screen", width: 600, height: 1067, kind: "phone", caption: "Missions" } },
        { title: "Speak on a real call", body: "An AI character listens, replies, asks follow-ups and pushes back — in an Indian, American, British or Australian accent.", visual: { src: "/products/talkel/call-600.webp", alt: "Talkel call screen during a practice conversation", width: 600, height: 1067, kind: "phone", caption: "The call" } },
        { title: "See every fix", body: "Usually within a minute: grammar, more natural phrasing, Hinglish translated word for word, filler words and pauses — explained in English or Hindi.", visual: { src: "/products/talkel/corrections-600.webp", alt: "Talkel corrections screen after a call", width: 600, height: 1067, kind: "phone", caption: "Corrections" } },
        { title: "Try the moment again", body: "Replay the exact line that went wrong until it comes out the way you meant it.", visual: { src: "/products/talkel/try-again-600.webp", alt: "Talkel try-again screen", width: 600, height: 1067, kind: "phone", caption: "Try again" } },
        { title: "Watch it add up", body: "Skills and progress tracked across every call, with ten free minutes of practice a day.", visual: { src: "/products/talkel/progress-600.webp", alt: "Talkel progress screen", width: 600, height: 1067, kind: "phone", caption: "Progress" } },
      ],
    },
    intro:
      "Talkel is a real-time voice call with an AI partner. People rehearse a job interview, a salary talk or a tough client call, then get a clear list of what to improve.",
    problem:
      "Plenty of people read and write English well but freeze when they have to speak it under pressure. Most apps drill vocabulary; almost none let you rehearse the moment itself.",
    solution:
      "AI characters react, ask follow-ups and push back on a live call. Open practice scenarios sit alongside eleven missions with five pressure levels. After each call Talkel scores the conversation and lists every fix — grammar, more natural phrasing, filler words and pauses — explained in English or Hindi.",
    features: [
      { title: "Real voice calls", body: "A live conversation with an AI partner who listens and replies, not a text chatbot." },
      { title: "Scenarios and missions", body: "Five open practice scenarios and eleven missions — interviews, raises, angry customers, visa interviews — each with five pressure levels." },
      { title: "Feedback that's specific", body: "Corrections for grammar and phrasing, Hinglish translated word for word, and filler words and pauses flagged." },
      { title: "Accents and language", body: "Indian, American, British or Australian accents; feedback explained in English or Hindi." },
      { title: "Progress over time", body: "Skills and progress tracked across calls, with a try-again loop for the moments that went wrong." },
    ],
    shots: [
      site("talkel", "Talkel"),
      { src: "/products/talkel/call-600.webp", alt: "Talkel call screen", width: 600, height: 1067, kind: "phone", caption: "Speak on a real call" },
      { src: "/products/talkel/corrections-600.webp", alt: "Talkel corrections screen after a call", width: 600, height: 1067, kind: "phone", caption: "Every fix, explained" },
      { src: "/products/talkel/mission-600.webp", alt: "Talkel mission selection screen", width: 600, height: 1067, kind: "phone", caption: "Missions with pressure levels" },
      { src: "/products/talkel/progress-600.webp", alt: "Talkel progress screen", width: 600, height: 1067, kind: "phone", caption: "Progress over time" },
    ],
    stack: ["Next.js 16", "NestJS", "Expo (Android)", "WebRTC voice", "Gemini Live", "PostgreSQL", "Prisma", "Redis"],
    engineering: [
      "A voice gateway bridges WebRTC audio to a real-time model, so calls feel like calls.",
      "Feedback is generated by a queue worker after the call, usually within a minute.",
      "Shared Zod contracts keep the API, web and mobile apps in step.",
    ],
    milestones: [
      { label: "Accounts, calls and feedback", state: "done" },
      { label: "Web app live", state: "done" },
      { label: "Google Play release", state: "done" },
      { label: "More missions and languages", state: "next" },
    ],
  },
  {
    slug: "talkel-school",
    index: "06",
    name: "Talkel Schools",
    category: "AI-powered education",
    description:
      "An education extension of the Talkel ecosystem: a teacher-led school LMS with a curriculum-grounded AI tutor.",
    tagline: "Your classroom. Your curriculum. Your AI learning companion.",
    stage: "development",
    status: "In development",
    statusNote:
      "In development, preparing for pilot QA with a small number of private schools in and around Pune. Not yet commercially available.",
    theme: { bg: "#cfc8ff", ink: "#0b0b0d", acc: "#2f45ff" },
    cover: { kind: "procedural", motif: "loop" },
    intro:
      "Talkel Schools combines a lightweight learning management system with a curriculum-grounded AI tutor. Teachers stay in charge of instruction; Talkel gives students extra support between lessons and gives teachers evidence about what needs reteaching.",
    problem:
      "Students often need more help than a class period allows, and teachers rarely see where understanding broke down until the next test. General-purpose chatbots aren't grounded in the school's curriculum — or safe to hand to children unsupervised.",
    solution:
      "The Talkel Learning Loop: a teacher publishes an approved lesson, students revisit it with an AI tutor at school or at home, practise, and Talkel records learning evidence. Teachers then get a next-day action plan and decide what to reteach.",
    features: [
      { title: "Teacher-approved lessons", body: "Teachers publish lessons and assignments; the tutor is grounded in school-approved material." },
      { title: "AI tutor in text and voice", body: "Students ask questions, hear explanations and practise, with age-appropriate responses." },
      { title: "Bilingual support", body: "Clarification in Marathi or Hindi while learning an English-medium topic, reinforcing the academic English terms." },
      { title: "Quizzes and topic progress", body: "Practice and assessment build topic-level evidence of understanding — without fixed learner labels." },
      { title: "Teacher insights", body: "Common misconceptions and suggested next steps that teachers can approve, edit or dismiss." },
      { title: "Parent portal and PWA", body: "Parents see progress; students learn on a PWA or the Android app." },
    ],
    shots: [
      { src: "/products/talkel-school/robot-wave.webp", alt: "The Talkel Schools robot character waving and holding a book", width: 288, height: 341, kind: "art", caption: "The Talkel Schools learning companion" },
      { src: "/products/talkel-school/girl-hero.webp", alt: "A Talkel Schools student character", width: 336, height: 338, kind: "art", caption: "Student character art" },
    ],
    stack: ["Next.js 16", "React 19", "Payload CMS 3", "PostgreSQL + pgvector", "Python FastAPI AI service", "PWA + Android"],
    engineering: [
      "Teacher-led, AI-supported: the AI never replaces teacher decisions or approves content on its own.",
      "Multi-school tenancy with cross-tenant access tests and row-level security on vector data.",
      "Usage metering and AI access windows that schools control.",
    ],
    milestones: [
      { label: "Foundation: tenancy, roles, design system", state: "done" },
      { label: "LMS and AI slice: lessons, tutor, quizzes, insights", state: "done" },
      { label: "Pilot QA sign-off", state: "current" },
      { label: "Pilot with three to five schools", state: "next" },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const liveProducts = products.filter((p) => p.stage === "live");
