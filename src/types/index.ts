export type AssetKind = "image" | "video";

export interface MediaAsset {
  id: string;
  title: string;
  src: string;
  originalPath: string;
  kind: AssetKind;
  width?: number;
  height?: number;
  aspectRatio: string;
  alt: string;
  caption: string;
  funnyCaption?: string;
  handwrittenNote?: string;
  chapters: number[];
  category: "romantic" | "funny" | "emotional" | "apology";
}

export interface ChapterMeta {
  number: number;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  emotionalStage:
    | "OUR STORY"
    | "MY REALIZATION"
    | "MY MISTAKES"
    | "YOUR PAIN"
    | "MY RESPONSIBILITY"
    | "MY CHANGES"
    | "OUR MEMORIES"
    | "OUR FUTURE";
  readingTime: string;
  accentTone: "blush" | "cream" | "burgundy" | "rose" | "gold";
  featuredAssetId?: string;
  summary: string;
}

export interface TimelineMoment {
  id: string;
  phase: string;
  dateLabel: string;
  title: string;
  description: string;
  handwrittenNote: string;
  assetId: string;
  isPlaceholder?: boolean;
}

export interface OpenWhenEnvelope {
  id: string;
  number: number;
  label: string;
  prompt: string;
  sealText: string;
  dateStamp: string;
  salutation: string;
  paragraphs: string[];
  closingNote: string;
  signature: string;
  assetId?: string;
}

export interface PromiseItem {
  id: string;
  number: string;
  title: string;
  commitment: string;
  actionExample: string;
  handwrittenMargin: string;
}

export interface DeservedPillar {
  id: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  reflectionNote: string;
}

export interface LittleThingItem {
  id: string;
  category: "habit" | "joke" | "conversation" | "moment";
  title: string;
  detail: string;
  note: string;
}

export interface ThingYouAre {
  number: number;
  text: string;
  isFinalApologyParagraph?: boolean;
}
