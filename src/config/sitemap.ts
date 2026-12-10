import type { LucideIcon } from "lucide-react";
import {
  BookOpenIcon,
  CompassIcon,
  ExternalLinkIcon,
  FolderTreeIcon,
  GraduationCapIcon,
  ScaleIcon,
  ToolCaseIcon,
} from "lucide-react";
import type { COURSE_CARD_COLORS } from "@/config/courses";
import { LINKS_NAV_LABEL } from "@/config/links";
import type { NavRoute } from "@/config/navigation";
import { EDITOR_PATH } from "@/config/pdf-editor";
import {
  RESOURCES_OPEN_SOURCE_PATH,
  RESOURCES_PAGE_PATH,
  RESOURCES_STUDENT_PATH,
} from "@/config/resources/copy";
import { DRIVE_SOURCES } from "@/config/sources";
import {
  THESIS_GUIDE_PATH,
  THESIS_KIT_PATH,
  THESIS_RESOURCES_PATH,
} from "@/config/thesis";
import { THESIS_KIT_LINK_LABEL } from "@/config/thesis-kit";

export interface SitemapEntry {
  description: string;
  label: string;
  to: NavRoute;
}

export interface SitemapBrowseEntry {
  description: string;
  folderId: string;
  label: string;
}

export interface SitemapGroup {
  color: (typeof COURSE_CARD_COLORS)[number];
  entries: SitemapEntry[];
  icon: LucideIcon;
  label: string;
  value: string;
}

export const SITEMAP_GROUPS: SitemapGroup[] = [
  {
    color: "chart-1",
    entries: [
      {
        description: "The index at a glance, with what changed most recently.",
        label: "Home",
        to: "/",
      },
      {
        description:
          "Search every indexed file by name, course, semester, or file type.",
        label: "Search files",
        to: "/search",
      },
      {
        description:
          "Every course in the program, grouped by year and semester.",
        label: "All courses",
        to: "/course",
      },
      {
        description:
          "Past exams and quizzes, pulled out of the course folders.",
        label: "Past exams",
        to: "/exams",
      },
      {
        description: "What reached the Drive in the most recent syncs.",
        label: "Recently added",
        to: "/recent",
      },
      {
        description: "Files you kept, held in this browser on this device.",
        label: "Saved",
        to: "/saved",
      },
    ],
    icon: CompassIcon,
    label: "Browse the index",
    value: "index",
  },
  {
    color: "chart-3",
    entries: [
      {
        description:
          "The full plan of study with prerequisites drawn as a roadmap.",
        label: "Plan of study",
        to: "/plan-of-study",
      },
      {
        description:
          "Official tuition reference numbers and a year fee planner with exports.",
        label: "Tuition and fees",
        to: "/tuition-fees",
      },
      {
        description:
          "Semester and cumulative GPA on the program's grading scale.",
        label: "GPA calculator",
        to: "/gpa-calculator",
      },
      {
        description:
          "Graduate admissions requirements, LIU and non-LIU tracks, and official contact points.",
        label: "Admissions guide",
        to: "/admissions",
      },
      {
        description:
          "The CENG and TENG bachelor programs in the same department, with the full plan of study.",
        label: "CCE undergraduate programs",
        to: "/cce",
      },
    ],
    icon: BookOpenIcon,
    label: "Program tools",
    value: "program",
  },
  {
    color: "chart-4",
    entries: [
      {
        description:
          "Open any PDF from the index, draw, type, and reorder pages, then save a copy.",
        label: "PDF editor",
        to: EDITOR_PATH,
      },
      {
        description:
          "Every tool worth opening, grouped by task, with its cost up front.",
        label: "Tools",
        to: RESOURCES_PAGE_PATH,
      },
      {
        description: "Free student plans with claim steps and renewal terms.",
        label: "Student plans",
        to: RESOURCES_STUDENT_PATH,
      },
      {
        description:
          "Public GitHub repositories with the licence class and maintenance state of each.",
        label: "Open source index",
        to: RESOURCES_OPEN_SOURCE_PATH,
      },
    ],
    icon: ToolCaseIcon,
    label: "Resources",
    value: "resources",
  },
  {
    color: "chart-2",
    entries: [
      {
        description:
          "How CENG695A and CENG695B run: eligibility, deliverables, the template chapters, topic selection, and the literature review.",
        label: "Thesis guide",
        to: THESIS_GUIDE_PATH,
      },
      {
        description:
          "agentic-thesis-kit, agent skills and a Claude Code plugin for the thesis: install, skills, checks, integrity, and limits.",
        label: THESIS_KIT_LINK_LABEL,
        to: THESIS_KIT_PATH,
      },
      {
        description:
          "The thesis stage by stage, from framing the topic to the final presentation.",
        label: "Thesis resources",
        to: THESIS_RESOURCES_PATH,
      },
    ],
    icon: GraduationCapIcon,
    label: "Thesis",
    value: "thesis",
  },
  {
    color: "chart-5",
    entries: [
      {
        description:
          "What this site is, and why it sits outside the official page.",
        label: "About",
        to: "/about",
      },
      {
        description: "Common questions about the program and about the index.",
        label: "FAQ",
        to: "/faq",
      },
      {
        description: "Send materials, report a bug, or ask something.",
        label: "Contact",
        to: "/contact",
      },
      {
        description: "The four semester folders in Drive, on one short page.",
        label: LINKS_NAV_LABEL,
        to: "/links",
      },
      {
        description:
          "Privacy, cookies, analytics, terms, and takedown requests.",
        label: "Privacy and terms",
        to: "/legal",
      },
    ],
    icon: ScaleIcon,
    label: "About this site",
    value: "site",
  },
];

export const SITEMAP_BROWSE_GROUP = {
  color: "chart-2",
  entries: DRIVE_SOURCES.map((source) => ({
    description: `Every folder shared for ${source.label.toLowerCase()}, as it sits in Drive.`,
    folderId: source.rootFolderId,
    label: source.label,
  })) satisfies SitemapBrowseEntry[],
  icon: FolderTreeIcon,
  label: "Drive folders",
  value: "browse",
} as const;

export const SITEMAP_DRIVE_GROUP = {
  color: "chart-1",
  icon: ExternalLinkIcon,
  label: "Drive folders, direct",
  value: "drive",
} as const;

export const SITEMAP_COURSES_GROUP = {
  color: "chart-4",
  icon: BookOpenIcon,
  label: "Course pages",
  value: "courses",
} as const;
