/// <reference types="vite/client" />

/** Injected at build time by vite.config.ts (scripts/build-info.mjs). */
declare const __BUILD_INFO__: {
  version: string | null;
  commit: string | null;
  context: string;
  branch: string | null;
  /** Branch on production (prod), else the context: preview, dev, local. */
  label: string;
  builtAt: string;
};

declare module "virtual:photo-manifest" {
  export interface PhotoStack {
    /** Shared base filename — stable key for URLs and photo-meta.json. */
    id: string;
    files: string[];
    cover: number;
    /** Cover file pixel dimensions. */
    w: number;
    h: number;
    /** `[width, height]` of every file, in `files` order. */
    dims: [number, number][];
  }
  export const photoStacks: PhotoStack[];
  export const PHOTOS_PER_PAGE: number;
  /** Full-resolution original (only load on explicit request). */
  export const photoSrc: (f: string) => string;
  /** Small grid thumbnail derivative (~500px wide). */
  export const photoThumb: (f: string) => string;
  /** Medium display derivative (~1200px wide); lightbox srcset on small/1x screens. */
  export const photoMedium: (f: string) => string;
  /** Large display derivative (~2000px wide) for the lightbox. */
  export const photoLarge: (f: string) => string;
  export const photos: string[];
}
