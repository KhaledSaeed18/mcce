import type { LucideIcon } from "lucide-react";
import {
  BadgeCheckIcon,
  BookmarkIcon,
  BookOpenTextIcon,
  CalculatorIcon,
  ClockIcon,
  CompassIcon,
  DollarSignIcon,
  FilePenLineIcon,
  FileTextIcon,
  FolderIcon,
  GraduationCapIcon,
  HardDriveIcon,
  HomeIcon,
  InfoIcon,
  LibraryIcon,
  MailIcon,
  MapIcon,
  NetworkIcon,
  RouteIcon,
  ScaleIcon,
  SearchIcon,
  ShieldQuestionIcon,
  SquareTerminalIcon,
  ToolCaseIcon,
  WrenchIcon,
} from "lucide-react";
import type { COURSE_CARD_COLORS } from "@/config/courses";
import { DRIVE_DIRECT_LINKS } from "@/config/drive-links";
import { EDITOR_PATH } from "@/config/pdf-editor";
import {
  RESOURCES_OPEN_SOURCE_PATH,
  RESOURCES_PAGE_PATH,
  RESOURCES_STUDENT_PATH,
} from "@/config/resources/copy";
import { PROGRAM_OFFICIAL_POS_URL, PROGRAM_OFFICIAL_URL } from "@/config/site";
import { DRIVE_SOURCES } from "@/config/sources";
import type { ThesisSectionPath } from "@/config/thesis";
import {
  THESIS_GUIDE_PATH,
  THESIS_KIT_PATH,
  THESIS_RESOURCES_PATH,
} from "@/config/thesis";

/** The command palette shows a shortlist; the search page is where everything is. */
export const COMMAND_RESULT_LIMIT = 8;

export const COMMAND_PALETTE_LABEL = "Search pages, files, and folders";

/** Pages sit above the file results, so they get a shorter list. */
export const COMMAND_PAGE_LIMIT = 4;

/** Bare "d", or Cmd/Ctrl+Shift+D, toggles light and dark. */
export const THEME_HOTKEY_KEY = "d";

export type NavRoute =
  | "/"
  | "/search"
  | "/course"
  | "/exams"
  | "/recent"
  | "/saved"
  | "/admissions"
  | "/thesis"
  | "/thesis/resources"
  | "/thesis/kit"
  | "/tuition-fees"
  | "/plan-of-study"
  | "/gpa-calculator"
  | "/cce"
  | "/editor"
  | "/resources"
  | "/resources/open-source"
  | "/resources/student"
  | "/about"
  | "/faq"
  | "/contact"
  | "/legal"
  | "/links"
  | "/sitemap";

interface NavEntryBase {
  description: string;
  icon: LucideIcon;
  /** Extra words the command palette matches, for terms the label and description leave out. */
  keywords?: string[];
  label: string;
}

export type NavPageEntry = NavEntryBase & { to: NavRoute };

export type NavEntry =
  | NavPageEntry
  | (NavEntryBase & { folderId: string; to: "/browse/$folderId" })
  | (NavEntryBase & { href: string });

export interface NavGroup {
  color: (typeof COURSE_CARD_COLORS)[number];
  entries: NavEntry[];
  icon: LucideIcon;
  label: string;
  /** Sits beside the entries as the group's one-line reason for existing. */
  tagline: string;
  value: string;
}

const BROWSE_ENTRIES: NavEntry[] = [
  {
    description: "The index at a glance, with the newest files on top.",
    icon: HomeIcon,
    label: "Home",
    to: "/",
  },
  {
    description: "Every indexed file by name, course, semester, or type.",
    icon: SearchIcon,
    label: "Search files",
    to: "/search",
  },
  {
    description: "All courses, grouped by year and semester.",
    icon: LibraryIcon,
    label: "All courses",
    to: "/course",
  },
  {
    description: "Exams and quizzes pulled out of the course folders.",
    icon: FileTextIcon,
    label: "Past exams",
    to: "/exams",
  },
  {
    description: "What reached the Drive in the most recent syncs.",
    icon: ClockIcon,
    label: "Recently added",
    to: "/recent",
  },
  {
    description: "Files you kept, held in this browser on this device.",
    icon: BookmarkIcon,
    label: "Saved",
    to: "/saved",
  },
  ...DRIVE_SOURCES.map((source) => ({
    description: `Folders shared for ${source.label.toLowerCase()}, as they sit in Drive.`,
    folderId: source.rootFolderId,
    icon: FolderIcon,
    label: source.label,
    to: "/browse/$folderId" as const,
  })),
  ...DRIVE_DIRECT_LINKS.map((link) => ({
    description: `Opens ${link.driveLabel} in Google Drive, outside this site.`,
    href: link.href,
    icon: HardDriveIcon,
    label: `${link.label} in Drive`,
  })),
];

const PROGRAM_ENTRIES: NavEntry[] = [
  {
    description: "The full plan with prerequisites drawn as a roadmap.",
    icon: MapIcon,
    label: "Plan of study",
    to: "/plan-of-study",
  },
  {
    description: "Semester and cumulative GPA on the program's scale.",
    icon: CalculatorIcon,
    label: "GPA calculator",
    to: "/gpa-calculator",
  },
  {
    description:
      "Reference tuition numbers and plan credits for each semester.",
    icon: DollarSignIcon,
    label: "Tuition and fees",
    to: "/tuition-fees",
  },
  {
    description: "Admissions steps, required documents, and contact emails.",
    icon: GraduationCapIcon,
    label: "Admissions guide",
    to: "/admissions",
  },
  {
    description: "The CENG and TENG bachelor programs in the same department.",
    icon: LibraryIcon,
    label: "CCE undergraduate",
    to: "/cce",
  },
  {
    description: "The plan of study as published by the department.",
    href: PROGRAM_OFFICIAL_POS_URL,
    icon: GraduationCapIcon,
    label: "Official plan (PDF)",
  },
  {
    description: "The department's own page for the graduate programs.",
    href: PROGRAM_OFFICIAL_URL,
    icon: NetworkIcon,
    label: "Official program page",
  },
];

const RESOURCE_ENTRIES: NavEntry[] = [
  {
    description: "Mark up any PDF from the index and save a copy.",
    icon: FilePenLineIcon,
    label: "PDF editor",
    to: EDITOR_PATH,
  },
  {
    description: "Tools by task, each with its cost up front.",
    icon: WrenchIcon,
    label: "Tools",
    to: RESOURCES_PAGE_PATH,
  },
  {
    description: "Free student plans, each with its claim steps.",
    icon: BadgeCheckIcon,
    label: "Student plans",
    to: RESOURCES_STUDENT_PATH,
  },
  {
    description: "Public repositories with the licence read for you.",
    icon: ToolCaseIcon,
    label: "Open source index",
    to: RESOURCES_OPEN_SOURCE_PATH,
  },
];

/** Also the home page's thesis cards and the thesis footer column. */
export const THESIS_NAV_ENTRIES: (NavPageEntry & { to: ThesisSectionPath })[] =
  [
    {
      description:
        "CENG695A and CENG695B: rules, chapters, and finding a topic.",
      icon: BookOpenTextIcon,
      keywords: ["eligibility", "grading", "supervisor", "template"],
      label: "Guide",
      to: THESIS_GUIDE_PATH,
    },
    {
      description:
        "agentic-thesis-kit: skills that take the thesis from idea to report.",
      icon: SquareTerminalIcon,
      keywords: [
        "thesis kit",
        "agentic",
        "claude code",
        "word template",
        "citations",
      ],
      label: "Kit",
      to: THESIS_KIT_PATH,
    },
    {
      description:
        "The tools for each stage, from the topic to the final presentation.",
      icon: RouteIcon,
      keywords: ["tools", "software", "screening", "citing"],
      label: "Resources",
      to: THESIS_RESOURCES_PATH,
    },
  ];

const SITE_ENTRIES: NavEntry[] = [
  {
    description:
      "What this site is, and why it sits outside the official page.",
    icon: InfoIcon,
    label: "About",
    to: "/about",
  },
  {
    description: "Common questions about the program and about the index.",
    icon: ShieldQuestionIcon,
    label: "FAQ",
    to: "/faq",
  },
  {
    description: "Send materials, report a bug, or ask something.",
    icon: MailIcon,
    label: "Contact",
    to: "/contact",
  },
  {
    description: "Privacy, cookies, analytics, terms, and takedowns.",
    icon: ScaleIcon,
    label: "Privacy and terms",
    to: "/legal",
  },
  {
    description: "Every page on this site, listed on one page.",
    icon: CompassIcon,
    label: "Sitemap",
    to: "/sitemap",
  },
];

export const THESIS_NAV_GROUP: NavGroup = {
  color: "chart-2",
  entries: THESIS_NAV_ENTRIES,
  icon: GraduationCapIcon,
  label: "Thesis",
  tagline: "One project over two terms, and what helps at each stage.",
  value: "thesis",
};

export const NAV_GROUPS: NavGroup[] = [
  {
    color: "chart-1",
    entries: BROWSE_ENTRIES,
    icon: CompassIcon,
    label: "Browse",
    tagline: "Everything indexed from the shared Drive folders.",
    value: "browse",
  },
  {
    color: "chart-3",
    entries: PROGRAM_ENTRIES,
    icon: MapIcon,
    label: "Program",
    tagline: "The plan you follow and the math that goes with it.",
    value: "program",
  },
  {
    color: "chart-4",
    entries: RESOURCE_ENTRIES,
    icon: ToolCaseIcon,
    label: "Resources",
    tagline:
      "A PDF editor built in, plus outside tools with what each one costs.",
    value: "resources",
  },
  THESIS_NAV_GROUP,
  {
    color: "chart-5",
    entries: SITE_ENTRIES,
    icon: InfoIcon,
    label: "About",
    tagline: "Who runs this index, and how to reach them.",
    value: "site",
  },
];

/** Past this many entries a group reads better as two columns than one long list. */
export const MEGA_MENU_TWO_COLUMN_THRESHOLD = 4;

/** Routes rendered without the header, footer, and page decoration. */
export const CHROMELESS_ROUTE_PREFIXES = ["/editor", "/links"];
