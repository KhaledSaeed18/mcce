import { THESIS_GUIDE_SECTIONS, THESIS_PARTS } from "@/config/thesis";
import type { ThesisNamedItem } from "@/lib/thesis/types";
import type {
  ThesisKitCommand,
  ThesisKitLink,
  ThesisKitQuestion,
  ThesisKitStage,
  ThesisKitStartPoint,
} from "@/lib/thesis-kit/types";

/**
 * Copy for /thesis/kit. Every claim here comes from the kit's repository
 * (README, CHANGELOG, docs/design.md, docs/decisions.md, ACCESSIBILITY.md,
 * the skills and the LIU pack) as of v0.5.1, read 2026-12-11. The version,
 * the release, and the skill list are not here: they come from
 * src/data/thesis-kit.json, which a scheduled sync keeps current.
 */

export const THESIS_KIT_NAME = "agentic-thesis-kit";
export const THESIS_KIT_REPO = "mcce-lab/agentic-thesis-kit";
export const THESIS_KIT_REPO_URL = `https://github.com/${THESIS_KIT_REPO}`;
export const THESIS_KIT_AUTHOR = "Khaled Saeed";
export const THESIS_KIT_PUBLISHER = "MCCE Lab";
export const THESIS_KIT_PUBLISHER_URL = "https://github.com/mcce-lab";

const repoPath = (path: string) => `${THESIS_KIT_REPO_URL}/blob/main/${path}`;
const repoTree = (path: string) => `${THESIS_KIT_REPO_URL}/tree/main/${path}`;

export const THESIS_KIT_DEMO_URL = repoTree("examples/demo-thesis");

const [PART_A, PART_B] = THESIS_PARTS;
const BOTH_PARTS = `${PART_A.code} and ${PART_B.code}`;

/** Page order. `label` is the short form for the jump row. */
export const THESIS_KIT_SECTIONS = {
  checks: {
    description:
      "Every step ends with a check that reports and changes nothing; you decide each fix.",
    id: "checks",
    label: "Checks",
    title: "What it checks",
  },
  demo: {
    description: "A complete workspace to read before you start your own.",
    id: "demo",
    label: "Demo",
    title: "The demo thesis",
  },
  faq: { description: "", id: "faq", label: "FAQ", title: "Questions" },
  install: {
    description:
      "The same steps by hand: install the plugin once, then keep the thesis in a folder of its own.",
    id: "install",
    label: "Install",
    title: "Install and first session",
  },
  integrity: {
    description:
      "The kit is built around what a committee expects of your work.",
    id: "integrity",
    label: "Integrity",
    title: "Academic integrity",
  },
  limits: {
    description: "What the kit does not do yet, so you can plan around it.",
    id: "limits",
    label: "Limits",
    title: "Limits",
  },
  packs: {
    description:
      "University rules live in packs, so the kit itself stays the same for every program.",
    id: "packs",
    label: "Packs",
    title: "Packs and contributing",
  },
  privacy: {
    description: "What leaves your computer, and what never does.",
    id: "privacy",
    label: "Privacy",
    title: "Privacy",
  },
  setup: {
    description:
      "Open Claude Code in an empty folder and paste this. The agent checks the computer, installs the kit, and starts the thesis, and asks before it installs anything.",
    id: "setup",
    label: "Setup prompt",
    title: "Set up with one prompt",
  },
  skills: {
    description:
      'Each skill is one command, or a plain request such as "find papers on my topic".',
    id: "skills",
    label: "Skills",
    title: "The skills",
  },
  stages: {
    description:
      "The guide explains each stage. These are the skills that help there.",
    id: "stages",
    label: "Stages",
    title: "Where each skill helps",
  },
  start: {
    description:
      "There is no need to start at the topic. The kit picks up from where the thesis is.",
    id: "start",
    label: "Start anywhere",
    title: "Start wherever you are",
  },
} as const;

export const THESIS_KIT_ORDER = [
  THESIS_KIT_SECTIONS.start,
  THESIS_KIT_SECTIONS.stages,
  THESIS_KIT_SECTIONS.setup,
  THESIS_KIT_SECTIONS.install,
  THESIS_KIT_SECTIONS.skills,
  THESIS_KIT_SECTIONS.checks,
  THESIS_KIT_SECTIONS.integrity,
  THESIS_KIT_SECTIONS.privacy,
  THESIS_KIT_SECTIONS.limits,
  THESIS_KIT_SECTIONS.demo,
  THESIS_KIT_SECTIONS.packs,
  THESIS_KIT_SECTIONS.faq,
] as const;

export const THESIS_KIT_HERO = {
  badge: "THESIS KIT",
  description:
    "agentic-thesis-kit is a set of agent skills and a Claude Code plugin that take a thesis from the first idea to the finished report, written in the university's own Word template. Every step ends with a check, and the choices stay with you.",
  highlight: "to the finished report.",
  installLabel: "Install",
  releaseNotesLabel: "Release notes",
  releasedPrefix: "Released",
  requirementsLabel: "You need",
  sourceLabel: "Source on GitHub",
  title: "From the first idea",
  versionPrefix: "Version",
} as const;

export const THESIS_KIT_REQUIREMENTS: string[] = [
  "Windows",
  "Desktop Microsoft Word",
  "Python 3.11 or later, with the py launcher",
  "Claude Code",
];

export const THESIS_KIT_START_POINTS: ThesisKitStartPoint[] = [
  {
    detail:
      "Three to five topic candidates from a program course or an interest, each checked against recent papers and the program's topic checks, with one-page summaries for the first supervisor meeting.",
    entry: "I have nothing yet",
    skills: ["ideate"],
  },
  {
    detail:
      "The idea checked like a candidate, its first sources, two to four research questions, and the proposal in the program's sections.",
    entry: "I have an idea",
    skills: ["proposal"],
  },
  {
    detail:
      "A folder of PDFs or a BibTeX or Zotero export, each source checked against its record, filed, and noted.",
    entry: "I have my sources",
    skills: ["literature"],
  },
  {
    detail:
      "A chapter drafted from your notes, then placed in the Word template.",
    entry: "I only need to write the report",
    skills: ["write", "report"],
  },
  {
    detail: "The report you already have, brought in and audited.",
    entry: "I have a report to fix",
    skills: ["report"],
  },
];

export const THESIS_KIT_START_NOTE =
  "`/thesis:start` asks where you are, which program pack to use, and which part is under way, then sets up the workspace for that point.";

/** The guide's stages, with the skills that help at each one. */
export const THESIS_KIT_STAGES: ThesisKitStage[] = [
  {
    guideSection: THESIS_GUIDE_SECTIONS.topic,
    note: "Candidates checked against recent papers, then the proposal and its research questions.",
    part: PART_A.code,
    skills: ["ideate", "proposal"],
    title: "Find the topic",
  },
  {
    guideSection: THESIS_GUIDE_SECTIONS.literatureReview,
    note: "Searched, screened, and catalogued papers, notes with pages, the gaps, and an audit of every source.",
    part: PART_A.code,
    skills: ["literature", "audit"],
    title: "Review the literature",
  },
  {
    guideSection: THESIS_GUIDE_SECTIONS.chapters,
    note: "Chapter drafts from checked sources, each verified before it goes into the report.",
    part: BOTH_PARTS,
    skills: ["write", "audit"],
    title: "Write the chapters",
  },
  {
    guideSection: THESIS_GUIDE_SECTIONS.chapters,
    note: "The experiment plan before the runs, every run recorded, results tables, and plots made from the runs.",
    part: PART_B.code,
    skills: ["experiments", "figures"],
    title: "Design, implementation, and results",
  },
  {
    guideSection: THESIS_GUIDE_SECTIONS.template,
    note: "Drafts placed in the department template by Word, then audited against it.",
    part: BOTH_PARTS,
    skills: ["report"],
    title: "Build the report",
  },
  {
    guideSection: THESIS_GUIDE_SECTIONS.howItWorks,
    note: "One record per exchange, feedback kept as rules, and the week's summary for the next meeting.",
    part: BOTH_PARTS,
    skills: ["supervisor", "progress"],
    title: "Weekly supervisor meetings",
  },
];

export const THESIS_KIT_ANYTIME_SKILLS = ["status", "doctor"] as const;

export const THESIS_KIT_ANYTIME_NOTE =
  "At any point, where the thesis stands and whether the computer is ready:";

export const THESIS_KIT_GUIDE_LINK_PREFIX = "In the guide:";

/** Steps and commands from the kit's README and its doctor skill. */
export const THESIS_KIT_SETUP_PROMPT: ThesisKitCommand = {
  copyLabel: "Copy the setup prompt",
  label: "Claude Code",
  lines: [
    `I want to start my master thesis with agentic-thesis-kit (${THESIS_KIT_REPO_URL}). This empty folder will hold my thesis workspace. Set it up with me step by step. Ask me before you install, download, or change anything, and do not clone the kit's repository into this folder.`,
    "",
    "1. Check this computer and tell me what you find:",
    "   - Windows",
    "   - desktop Microsoft Word (Microsoft 365, or Office 2016 or later), not Word for the web",
    "   - Python 3.11 or later, with the py launcher (py --version)",
    "   - Git for Windows (recommended, not required)",
    "   For anything missing, tell me where to get it, wait until I have installed it, then check again.",
    "",
    "2. When Windows, Word, and Python are ready, install the kit as a Claude Code plugin:",
    `   claude plugin marketplace add ${THESIS_KIT_REPO}`,
    "   claude plugin install thesis@agentic-thesis-kit",
    "",
    '3. Explain in a few lines how I work with the kit: each skill is one command, /thesis:<skill>, or a plain request such as "find papers on my topic". /thesis:doctor checks the computer and installs the Python packages it needs after asking, and /thesis:status says where the thesis stands.',
    "",
    "4. Run /thesis:start to set up the workspace. If the thesis skills are not available in this session yet, tell me to restart Claude Code in this folder and type /thesis:start.",
    "",
    "For the whole thesis: the decisions are mine. Do not choose for me, show me what you could not check, and remind me to confirm the university's rules and template with my supervisor, since they can change between years.",
  ],
};

export const THESIS_KIT_SETUP_NOTE =
  "You stay in charge: read what the agent reports at each step and answer its questions. If a `/thesis` command is not found after the install, restart Claude Code in the same folder and type `/thesis:start`.";

export const THESIS_KIT_INSTALL_PLUGIN: ThesisKitCommand = {
  copyLabel: "Copy the install command for Claude Code",
  label: "Claude Code",
  lines: ["/plugin install thesis --marketplace mcce-lab/agentic-thesis-kit"],
};

export const THESIS_KIT_INSTALL_TERMINAL: ThesisKitCommand = {
  copyLabel: "Copy the install commands for PowerShell",
  label: "PowerShell",
  lines: [
    "claude plugin marketplace add mcce-lab/agentic-thesis-kit",
    "claude plugin install thesis@agentic-thesis-kit",
  ],
};

export const THESIS_KIT_FIRST_SESSION: ThesisKitCommand = {
  copyLabel: "Copy the start command",
  label: "Claude Code",
  lines: ["/thesis:start"],
};

export const THESIS_KIT_UPDATE: ThesisKitCommand = {
  copyLabel: "Copy the update commands for PowerShell",
  label: "PowerShell",
  lines: [
    "claude plugin marketplace update agentic-thesis-kit",
    "claude plugin update thesis@agentic-thesis-kit",
  ],
};

export const THESIS_KIT_OTHER_AGENTS: ThesisKitCommand = {
  copyLabel: "Copy the install command for other agents",
  label: "PowerShell",
  lines: ["npx skills add mcce-lab/agentic-thesis-kit"],
};

export const THESIS_KIT_INSTALL_COPY = {
  agents:
    "This installs the skills without the kit's engine and without the Claude Code safety hook. These skills call the engine, so they need the plugin:",
  agentsTitle: "Other agents",
  firstSession:
    "Make an empty folder for the thesis, open it in Claude Code, and type:",
  firstSessionAfter:
    "The kit checks the computer and sets up the workspace. `/thesis:doctor` installs the Python packages it needs, after asking, and `/thesis:status` says where the thesis stands at any time.",
  firstSessionTitle: "2. Start the thesis",
  pluginIntro: "In Claude Code:",
  pluginTitle: "1. Install the plugin",
  terminalIntro: "Or from PowerShell, in two steps:",
  update:
    "A workspace made by an earlier version keeps working. When it is older than the kit, `/thesis:status` suggests `kit.py update`: `update --dry-run` shows what it would add, and `update --set-version --brief` adds it.",
  updateTitle: "Update",
} as const;

/** The skills that call the kit's engine, so they need the plugin install. */
export const THESIS_KIT_ENGINE_SKILLS = [
  "ideate",
  "proposal",
  "literature",
  "audit",
  "report",
  "supervisor",
  "progress",
  "experiments",
  "figures",
] as const;

export const THESIS_KIT_CHECKS: ThesisNamedItem[] = [
  {
    detail:
      "A bib entry is written only from the record its DOI or arXiv ID resolves to, at Crossref, DataCite, doi.org, or arXiv, never from a model's memory. The audit fetches the record again and compares title, authors, year, venue, and pages.",
    title: "Citations against their records",
  },
  {
    detail:
      "OpenAlex flags retracted works. The audit fails a retracted entry and names the sentences that cite it.",
    title: "Retractions flagged",
  },
  {
    detail:
      "Every number in a cited sentence is checked against the source's text and your notes, with the page it was found on. What could not be checked is listed.",
    title: "Numbers matched to their page",
  },
  {
    detail:
      "Each result in a draft points to a recorded run with its command, code commit, data hashes, and environment. Failed runs stay recorded.",
    title: "Results traced to runs",
  },
  {
    detail:
      "The report engine drives desktop Word, so every style, caption, cross-reference, and reference is Word's own. The report is then audited against the template, with PDF pages to look at.",
    title: "Built by Word, then audited",
  },
  {
    detail:
      "The kit works in a copy and never changes the template. In Claude Code, a hook keeps the template, the report snapshots, and the recorded runs read-only.",
    title: "The template stays read-only",
  },
];

export const THESIS_KIT_SKILL_LABELS = {
  givesYou: "Gives you",
  startsFrom: "Starts from",
} as const;

export const THESIS_KIT_CHECKS_NOTE =
  "Papers are searched through OpenAlex, and only legal open-access copies are downloaded: the publisher's own, arXiv, or Europe PMC. A paper behind a sign-in is left for you to get through the library.";

export const THESIS_KIT_INTEGRITY: ThesisNamedItem[] = [
  {
    detail:
      "The kit is there to assist. It finds sources, checks claims, and keeps the format right, but it does not make decisions for you or finish the work for you. The choices and the judgement stay with you, and drafts mark the places only you can fill.",
    title: "The thesis is your work",
  },
  {
    detail:
      "Read every source the kit cites, every draft it writes, and every result it reports before you use them. Its checks help, but they do not replace your own reading or your supervisor's review.",
    title: "Check everything yourself",
  },
  {
    detail:
      "The LIU pack follows the CCE 2025-2026 template and this site's thesis guide. Rules, deadlines, and the template can change from one year or semester to the next, so confirm them with your supervisor or the thesis coordinator.",
    title: "Rules and templates change",
  },
  {
    detail:
      "Follow LIU's policy on AI use, and agree with your supervisor how you use the kit.",
    title: "Follow the rules that apply to you",
  },
  {
    detail:
      "No invisible characters, look-alike letters, or automatic word swapping. The kit does not try to fool AI detectors.",
    title: "Honest about AI",
  },
  {
    detail:
      "Every citation points to a source the kit found and checked, and every result to a recorded run. It never calls a topic novel and never chooses one for you.",
    title: "Nothing invented",
  },
];

export const THESIS_KIT_PRIVACY: ThesisNamedItem[] = [
  {
    detail:
      "It drafts messages to your supervisor. You read them and send them yourself.",
    title: "The kit never sends anything",
  },
  {
    detail:
      "Scholarly services get a generic client name that names the kit, never your name or email. Their answers are cached in the workspace, so asking again is free and works offline.",
    title: "No personal data to outside services",
  },
  {
    detail:
      "The thesis lives in a folder on your machine, and in a private git repository if you choose one. Updates to the kit never overwrite it.",
    title: "Your workspace is yours",
  },
  {
    detail:
      "Install the plugin instead of cloning the repository. Cloning mixes the kit with the thesis, turns every update into a merge conflict, and a thesis can end up in a public fork.",
    title: "Install, do not clone",
  },
];

export const THESIS_KIT_LIMITS: ThesisNamedItem[] = [
  {
    detail:
      "The report module drives desktop Microsoft Word on Windows. macOS, Linux, and Word for the web are not supported. It is tested on Microsoft 365 Word on Windows 11.",
    title: "Windows and desktop Word only",
  },
  {
    detail:
      "The reference list is formatted in IEEE, the style of the LIU pack. Other styles come later.",
    title: "IEEE references only",
  },
  {
    detail:
      "OpenAlex gives each network address a small free daily budget, about 100 searches. Looking up a work by its DOI costs nothing, and the commands show what is left.",
    title: "A small daily search budget",
  },
  {
    detail:
      "There are no skills for the final presentation or the defense yet. They come after the maintainer has been through both in their own thesis.",
    title: "No presentation or defense skills",
  },
  {
    detail:
      "The kit does not run Word's Accessibility Checker. Run it yourself before handing the report in.",
    title: "Word's accessibility check is yours",
  },
  {
    detail:
      "A report already placed in one template cannot be moved into a newer one yet.",
    title: "No template migration",
  },
];

export const THESIS_KIT_DEMO = {
  linkLabel: "Open the demo thesis",
  description:
    "A fictional thesis on intrusion detection for home IoT networks, run through every skill. Its team and supervisor are invented. Its seven sources are real, each checked against its record, and every check the kit offers passes on it.",
  points: [
    "Three topic candidates, the chosen one, and the proposal",
    "Seven real sources with notes, a gap list, and a survey report",
    "Chapter 1 in the kit's draft format",
    "Supervisor records, the rules they became, and a weekly progress summary",
    "A pilot experiment on synthetic data: ten recorded runs, one failed and kept, a results table, and figures made from the runs",
  ],
} as const;

export const THESIS_KIT_PACKS: ThesisNamedItem[] = [
  {
    detail:
      "The kit ships with a pack for MCCE at LIU: the CCE 2025-2026 Word template, unchanged, and the course facts for CENG695A and CENG695B, taken from this site's thesis guide. The template belongs to LIU and is not covered by the kit's licence.",
    title: "The LIU MCCE pack",
  },
  {
    detail:
      "Everything that belongs to one program sits in its pack: the courses, deliverables, grading, and chapters in pack.yaml, the rules with their sources, and the template with its profile. Another program means a new pack, not a change to the kit, and its template has to pass the engine's self-test.",
    title: "Another program",
  },
];

export const THESIS_KIT_CONTRIBUTE_TITLE = "Contributing";

export const THESIS_KIT_CONTRIBUTE_NOTE =
  "Never paste anything from a real thesis into an issue. Reproduce a problem on the demo thesis instead.";

export const THESIS_KIT_CONTRIBUTE_LINKS: ThesisKitLink[] = [
  {
    href: `${THESIS_KIT_REPO_URL}/issues/new/choose`,
    label: "Issue forms: bugs, features, new packs",
  },
  { href: repoPath("CONTRIBUTING.md"), label: "CONTRIBUTING.md" },
  { href: repoPath("ACCESSIBILITY.md"), label: "ACCESSIBILITY.md" },
  { href: repoTree("packs/liu-mcce"), label: "The LIU MCCE pack" },
];

export const THESIS_KIT_FAQ: ThesisKitQuestion[] = [
  {
    answer:
      "No. It assists: it finds sources, checks claims, and keeps the format right. It does not make decisions or finish the work for you. Check and validate everything it produces yourself, and follow LIU's policy on AI use.",
    question: "Does the kit write my thesis for me?",
  },
  {
    answer:
      "Windows, desktop Microsoft Word, Python 3.11 or later with the py launcher, and Claude Code. The doctor skill checks the computer and installs the Python packages it needs, after asking.",
    question: "What do I need to run it?",
  },
  {
    answer:
      "The skills follow the open Agent Skills format, so other agents can add them with npx skills add mcce-lab/agentic-thesis-kit. That route leaves out the kit's engine and the safety hook, so most skills still need the Claude Code plugin.",
    question: "Can I use it with an agent other than Claude Code?",
  },
  {
    answer:
      "No. The kit never sends anything: it drafts messages and you send them. Scholarly services are called with a generic client name and no personal data, and their answers are cached in your workspace.",
    question: "Does it send my thesis anywhere?",
  },
  {
    answer:
      "No. The thesis lives in your own workspace, which the kit never overwrites when it updates. A workspace made by an earlier version keeps working, and the status skill says when kit.py update has something to add.",
    question: "Will an update overwrite my work?",
  },
  {
    answer:
      "No. It is a student project, not affiliated with or endorsed by LIU. The LIU template in its pack belongs to the university, and the rules and template can change between years, so confirm them with your supervisor or the thesis coordinator.",
    question: "Is it an official LIU tool?",
  },
];

export const THESIS_KIT_HEAD = {
  description:
    "agentic-thesis-kit: agent skills and a Claude Code plugin for the MCCE thesis, from the first topic idea to the report in LIU's Word template.",
  imageAlt:
    "The agentic-thesis-kit mark, a thesis page with a spark, on the MCCE site.",
  title: "Thesis kit",
} as const;

export const THESIS_KIT_OG_IMAGE_PATH = "/og-thesis-kit.png";

export const THESIS_KIT_SCHEMA = {
  applicationCategory: "EducationalApplication",
  breadcrumb: "Kit",
  operatingSystem: "Windows",
} as const;

export const THESIS_KIT_LINK_LABEL = "Thesis kit";

/** Shown on the guide and the resources page, which link here. */
export const THESIS_KIT_CALLOUT = {
  linkLabel: "See the thesis kit",
  text: "agentic-thesis-kit is a set of Claude Code skills for this project. It checks topic ideas, finds and verifies sources, drafts chapters from checked sources, records experiments, and builds the report in LIU's Word template. The choices stay with you.",
  title: "The thesis kit",
} as const;

export const THESIS_KIT_STAGE_BACKLINK =
  "Skills for this stage in the thesis kit";

export const THESIS_KIT_FOOTER_NOTE =
  "agentic-thesis-kit is a student project, part of MCCE Lab. It is not affiliated with or endorsed by Lebanese International University or any other university.";
