export interface ResourceLink {
  label: string;
  href: string;
  kind?: "web" | "repo" | "docs";
}

export interface CommandSnippet {
  title: string;
  lang?: string;
  code: string;
  note?: string;
}

export interface VideoRef {
  status: "live" | "upcoming";
  id?: string;
  title: string;
  note?: string;
}

export interface Subsection {
  id?: string;
  title: string;
  lead?: string;
  paragraphs: string[];
  bullets?: { label: string; text: string }[];
  links?: ResourceLink[];
  snippets?: CommandSnippet[];
  callout?: {
    title: string;
    text: string;
  };
}

export interface QuickTable {
  title: string;
  desc?: string;
  columns: { label: string; key: string; mono?: boolean }[];
  rows: Record<string, string>[];
}

export interface Chapter {
  n: number;
  id: string;
  title: string;
  summary: string;
  shortTitle: string;
  marker: string;
  img: string;
  imgAlt: string;
  imgCaption: string;
  intro: string[];
  subsections: Subsection[];
  table?: QuickTable;
  video: VideoRef;
}
