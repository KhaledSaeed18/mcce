import type { LucideIcon } from "lucide-react";

export type HeroQuickLinkRoute =
  | "/course"
  | "/exams"
  | "/plan-of-study"
  | "/gpa-calculator"
  | "/admissions"
  | "/tuition-fees"
  | "/recent"
  | "/search"
  | "/editor";

export interface HeroQuickLink {
  icon: LucideIcon;
  label: string;
  to: HeroQuickLinkRoute;
}
