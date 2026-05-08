/**
 * Magazine Page Type Definitions
 * 
 * Defines the structure for different page types in the digital magazine.
 * Each page type supports different content layouts and animations.
 */

export type PageType = "blank" | "cover" | "article" | "image-showcase" | "gallery" | "section-intro" | "back-cover";

export interface AnimationConfig {
  type: "fade" | "slide" | "scale" | "stagger";
  duration?: number;
  delay?: number;
  staggerDelay?: number;
}

export interface ImageContent {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
}

export interface ArticleContent {
  headline: string;
  subheadline?: string;
  author?: string;
  date?: string;
  body: string[];
  images?: ImageContent[];
  pullQuote?: string;
  hyperlinks?: Record<string, number>; // keyword -> page ID mapping for internal links
}

export interface GalleryContent {
  title: string;
  images: ImageContent[];
  layout: "grid" | "masonry" | "carousel";
}

export interface SectionIntroContent {
  title: string;
  subtitle?: string;
  description?: string;
  backgroundImage?: string;
}

export interface CoverContent {
  title: string;
  issue?: string;
  date?: string;
  coverLines?: string[];
  backgroundImage?: string;
}

/**
 * Main Page Interface
 * 
 * Represents a single page in the magazine with its content and animation settings
 */
export interface MagazinePage {
  id: number;
  type: PageType;
  content: ArticleContent | ImageContent | GalleryContent | SectionIntroContent | CoverContent;
  animations?: AnimationConfig;
  backgroundColor?: string;
}

/**
 * Table of Contents Entry
 */
export interface TOCEntry {
  pageId: number;
  title: string;
  type: PageType;
}
