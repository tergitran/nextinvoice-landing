import type { LucideIcon } from "lucide-react";

export type Screenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type FeatureBlock = {
  title: string;
  paragraphs: string[];
  points?: string[];
  image?: Screenshot;
};

export type FeatureList = {
  title: string;
  intro?: string;
  groups: { label?: string; items: string[] }[];
  /** Render items as a numbered column list (used for Excel column specs). */
  numbered?: boolean;
};

export type FeaturePage = {
  slug: string;
  icon: LucideIcon;
  /** Short label used in the menu, footer and related links. */
  navLabel: string;
  /** One-line summary used in the mega-menu and on the home page card. */
  navDescription: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  lead: string;
  heroImage: Screenshot;
  blocks: FeatureBlock[];
  lists?: FeatureList[];
  notes: string[];
  related: string[];
};
