export type CalloutTone = "tip" | "info" | "warning";

export interface DocCallout {
  tone: CalloutTone;
  title: string;
  body: string;
}

export interface DocStep {
  title: string;
  detail: string;
  duration?: string;
}

export interface DocTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface DocImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface DocSection {
  id: string;
  heading: string;
  paragraphs: string[];
  callout?: DocCallout;
  steps?: DocStep[];
  table?: DocTable;
  bullets?: string[];
  image?: DocImage;
}

export interface DocCategory {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: "store" | "coffee" | "wrench" | "package";
  order: number;
}

export interface DocArticle {
  id: string;
  slug: string;
  category: string;
  docCode: string;
  title: string;
  summary: string;
  version: string;
  updatedAt: string;
  readMinutes: number;
  owner: string;
  popular: boolean;
  keywords: string[];
  sections: DocSection[];
}

export interface FaqItem {
  id: string;
  topic: "operasional" | "stok-logistik" | "peralatan" | "kemitraan-biaya";
  topicLabel: string;
  question: string;
  answer: string;
  relatedSlug?: string;
  relatedCategory?: string;
  keywords: string[];
}

export interface OnboardingTask {
  id: string;
  title: string;
  description: string;
  estimate: string;
  docHref?: string;
  docLabel?: string;
}

export interface OnboardingPhase {
  id: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  tasks: OnboardingTask[];
}

export interface ChangelogEntry {
  id: string;
  date: string;
  version: string;
  docCode: string;
  title: string;
  summary: string;
  changeType: "pembaruan" | "revisi" | "dokumen-baru";
  href: string;
}

export interface SearchResultItem {
  id: string;
  kind: "article" | "faq";
  title: string;
  snippet: string;
  href: string;
  categoryLabel: string;
  docCode?: string;
  score: number;
}

export interface HighlightSegment {
  text: string;
  matched: boolean;
}
