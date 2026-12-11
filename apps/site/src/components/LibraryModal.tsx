"use client";

import * as React from "react";
import {
  Stamp,
  generateMark,
  type MarkFinish,
  type MarkInk,
  type MarkShape,
  type MarkVariety,
  type MascotId,
} from "@namestamper/react";
import styles from "./LibraryModal.module.css";

export interface LibraryPreset {
  id: string;
  title: string;
  subtitle: string;
  seed: string;
  variety: MarkVariety;
  mascot: MascotId;
  shape: MarkShape;
  finish: MarkFinish;
  defaultInk: MarkInk;
  isNew?: boolean;
}

const EXTRA_CARVED_PRESETS: LibraryPreset[] = [
  {
    id: "carved-alt-smile",
    title: "Mizutama Carved",
    subtitle: "SMILE!",
    seed: "MIZUTAMA",
    variety: "carved",
    mascot: "smile",
    shape: "round",
    finish: "ink",
    defaultInk: "jade",
  },
  {
    id: "carved-alt-cat",
    title: "Lucky Cat Carved",
    subtitle: "APPROVED",
    seed: "CIRI",
    variety: "carved",
    mascot: "cat",
    shape: "round",
    finish: "ink",
    defaultInk: "red",
  },
  {
    id: "carved-alt-coffee",
    title: "Morning Brew",
    subtitle: "ESPRESSO",
    seed: "COFFEE",
    variety: "carved",
    mascot: "coffee",
    shape: "clover",
    finish: "ink",
    defaultInk: "black",
  },
  {
    id: "carved-alt-heart",
    title: "Love Carved",
    subtitle: "HANDMADE",
    seed: "LOVE",
    variety: "carved",
    mascot: "heart",
    shape: "round",
    finish: "ink",
    defaultInk: "red",
  },
  {
    id: "carved-alt-sun",
    title: "Sunburst Carved",
    subtitle: "GOOD DAY",
    seed: "SUNNY",
    variety: "carved",
    mascot: "sun",
    shape: "round",
    finish: "ink",
    defaultInk: "gold",
  },
  {
    id: "carved-alt-book",
    title: "Ex Libris",
    subtitle: "LIBRARY",
    seed: "EX LIBRIS",
    variety: "carved",
    mascot: "book",
    shape: "arch",
    finish: "ink",
    defaultInk: "indigo",
  },
];

export const CARVED_MASCOT_NAMES: Record<MascotId, string> = {
  cat: "Cat & letter",
  coffee: "Running cup",
  heart: "Winged heart",
  sun: "Sunrise",
  book: "Walking book",
  smile: "Frog",
  moon: "Sleepy moon",
  spark: "Snail",
  bear: "Cozy bear",
  ghost: "Happy ghost",
  rocket: "Rocket",
  camera: "Film camera",
  trophy: "Trophy",
  shiba: "Shiba Inu",
};

export const CARVED_PRESETS: LibraryPreset[] = [
  { id: "carved-frog", title: "You Did It!", seed: "YOU DID IT!", subtitle: "", variety: "carved", mascot: "smile", shape: "round", finish: "ink", defaultInk: "jade" },
  { id: "carved-cat", title: "Hi, Friend", seed: "HI, FRIEND", subtitle: "", variety: "carved", mascot: "cat", shape: "round", finish: "ink", defaultInk: "red" },
  { id: "carved-coffee", title: "Fuel Up", seed: "FUEL UP", subtitle: "", variety: "carved", mascot: "coffee", shape: "rect", finish: "ink", defaultInk: "black" },
  { id: "carved-heart", title: "With Love", seed: "WITH LOVE", subtitle: "", variety: "carved", mascot: "heart", shape: "clover", finish: "ink", defaultInk: "red" },
  { id: "carved-sun", title: "Keep Glowing", seed: "KEEP GLOWING", subtitle: "", variety: "carved", mascot: "sun", shape: "arch", finish: "ink", defaultInk: "gold" },
  { id: "carved-book", title: "One More Page", seed: "ONE MORE PAGE", subtitle: "", variety: "carved", mascot: "book", shape: "rect", finish: "ink", defaultInk: "indigo" },
  { id: "carved-moon", title: "Rest Easy", seed: "REST EASY", subtitle: "", variety: "carved", mascot: "moon", shape: "hex", finish: "ink", defaultInk: "indigo" },
  { id: "carved-snail", title: "Slow & Steady", seed: "SLOW & STEADY", subtitle: "", variety: "carved", mascot: "spark", shape: "round", finish: "ink", defaultInk: "black" },
  { id: "carved-bear", title: "Bear Hug", seed: "BEAR HUG", subtitle: "", variety: "carved", mascot: "bear", shape: "clover", finish: "ink", defaultInk: "gold", isNew: true },
  { id: "carved-ghost", title: "Boo Crew", seed: "BOO!", subtitle: "", variety: "carved", mascot: "ghost", shape: "arch", finish: "ink", defaultInk: "black", isNew: true },
  { id: "carved-rocket", title: "Ship It!", seed: "SHIP IT!", subtitle: "", variety: "carved", mascot: "rocket", shape: "hex", finish: "ink", defaultInk: "red", isNew: true },
  { id: "carved-camera", title: "Say Cheese", seed: "CLICK!", subtitle: "", variety: "carved", mascot: "camera", shape: "rect", finish: "ink", defaultInk: "indigo", isNew: true },
  { id: "carved-trophy", title: "First Place", seed: "WINNER", subtitle: "", variety: "carved", mascot: "trophy", shape: "shield", finish: "ink", defaultInk: "gold", isNew: true },
  { id: "carved-shiba", title: "Good Boy", seed: "MUCH WOW", subtitle: "", variety: "carved", mascot: "shiba", shape: "round", finish: "ink", defaultInk: "jade", isNew: true },
  ...EXTRA_CARVED_PRESETS,
];

export const LIBRARY_PRESETS: LibraryPreset[] = [
  {
    id: "postal-cat",
    title: "Postal Cat",
    subtitle: "THANK YOU",
    seed: "THANK YOU",
    variety: "postal",
    mascot: "cat",
    shape: "round",
    finish: "ink",
    defaultInk: "red",
  },
  {
    id: "smile-mizutama",
    title: "Smile Seal",
    subtitle: "MIZUTAMA",
    seed: "SMILE!",
    variety: "ring-badge",
    mascot: "smile",
    shape: "round",
    finish: "ink",
    defaultInk: "indigo",
  },
  {
    id: "labyrinth-hanko",
    title: "Jonas Hanko",
    subtitle: "WOOD SEAL",
    seed: "JONAS SODER",
    variety: "hanko-maze",
    mascot: "spark",
    shape: "rect",
    finish: "ink",
    defaultInk: "black",
  },
  {
    id: "do-not-bend",
    title: "Do Not Bend",
    subtitle: "CIRI APPROVED",
    seed: "DO NOT BEND",
    variety: "mascot",
    mascot: "cat",
    shape: "clover",
    finish: "ink",
    defaultInk: "black",
  },
  {
    id: "postage-sun",
    title: "Air Mail Sun",
    subtitle: "AIR MAIL",
    seed: "AIR MAIL",
    variety: "postage",
    mascot: "sun",
    shape: "rect",
    finish: "ink",
    defaultInk: "gold",
  },
  {
    id: "coffee-enamel",
    title: "Coffee Club",
    subtitle: "CAFFEINE",
    seed: "COFFEE CLUB",
    variety: "enamel-pin",
    mascot: "coffee",
    shape: "clover",
    finish: "enamel",
    defaultInk: "red",
  },
  {
    id: "well-done-pin",
    title: "Well Done",
    subtitle: "EXCELLENT",
    seed: "WELL DONE",
    variety: "enamel-pin",
    mascot: "heart",
    shape: "round",
    finish: "enamel",
    defaultInk: "indigo",
  },
  {
    id: "good-job-pin",
    title: "Good Job",
    subtitle: "HONOR ROLL",
    seed: "GOOD JOB",
    variety: "enamel-pin",
    mascot: "book",
    shape: "shield",
    finish: "enamel",
    defaultInk: "jade",
  },
  {
    id: "night-owl",
    title: "Night Owl",
    subtitle: "MIDNIGHT",
    seed: "NIGHT OWL",
    variety: "ring-badge",
    mascot: "moon",
    shape: "round",
    finish: "ink",
    defaultInk: "indigo",
  },
  {
    id: "superb-sun",
    title: "Superb Pin",
    subtitle: "BRIGHT DAY",
    seed: "SUPERB",
    variety: "enamel-pin",
    mascot: "sun",
    shape: "hex",
    finish: "enamel",
    defaultInk: "gold",
  },
  {
    id: "first-class",
    title: "First Class",
    subtitle: "EXPRESS",
    seed: "FIRST CLASS",
    variety: "postal",
    mascot: "spark",
    shape: "round",
    finish: "ink",
    defaultInk: "red",
  },
  {
    id: "creative-club",
    title: "Creative Club",
    subtitle: "STUDIO 2026",
    seed: "CREATIVE",
    variety: "ring-badge",
    mascot: "heart",
    shape: "round",
    finish: "ink",
    defaultInk: "jade",
  },
  {
    id: "studio-hanko",
    title: "Studio Hanko",
    subtitle: "VERIFIED",
    seed: "STUDIO",
    variety: "hanko-maze",
    mascot: "spark",
    shape: "hanko",
    finish: "ink",
    defaultInk: "red",
  },
  {
    id: "tea-postage",
    title: "Morning Brew",
    subtitle: "SPECIAL",
    seed: "BREW MAIL",
    variety: "postage",
    mascot: "coffee",
    shape: "rect",
    finish: "ink",
    defaultInk: "indigo",
  },
  {
    id: "star-arch",
    title: "Star Arch Pin",
    subtitle: "MILESTONE",
    seed: "MILESTONE",
    variety: "enamel-pin",
    mascot: "spark",
    shape: "arch",
    finish: "enamel",
    defaultInk: "black",
  },
  {
    id: "die-cut-cat",
    title: "Die-Cut Cat",
    subtitle: "",
    seed: "Lucky Cat",
    variety: "die-cut",
    mascot: "cat",
    shape: "round",
    finish: "enamel",
    defaultInk: "red",
  },
  {
    id: "ship-it-pin",
    title: "Ship It Pin",
    subtitle: "LAUNCHED",
    seed: "SHIP IT!",
    variety: "enamel-pin",
    mascot: "rocket",
    shape: "hex",
    finish: "enamel",
    defaultInk: "red",
    isNew: true,
  },
  {
    id: "champion-pin",
    title: "Champion Pin",
    subtitle: "1ST PLACE",
    seed: "CHAMPION",
    variety: "enamel-pin",
    mascot: "trophy",
    shape: "shield",
    finish: "enamel",
    defaultInk: "gold",
    isNew: true,
  },
  {
    id: "boo-postage",
    title: "Spooky Mail",
    subtitle: "BOO POST",
    seed: "BOO MAIL",
    variety: "postage",
    mascot: "ghost",
    shape: "rect",
    finish: "ink",
    defaultInk: "black",
    isNew: true,
  },
  {
    id: "shiba-postal",
    title: "Shiba Express",
    subtitle: "GOOD BOY",
    seed: "SHIBA POST",
    variety: "postal",
    mascot: "shiba",
    shape: "round",
    finish: "ink",
    defaultInk: "gold",
    isNew: true,
  },
  {
    id: "snapshot-seal",
    title: "Photo Club",
    subtitle: "35MM FILM",
    seed: "SNAPSHOT",
    variety: "ring-badge",
    mascot: "camera",
    shape: "round",
    finish: "ink",
    defaultInk: "indigo",
    isNew: true,
  },
  {
    id: "bear-enamel",
    title: "Cozy Bear Pin",
    subtitle: "WOODLAND",
    seed: "COZY BEAR",
    variety: "enamel-pin",
    mascot: "bear",
    shape: "clover",
    finish: "enamel",
    defaultInk: "jade",
    isNew: true,
  },
];

const PRESETS = [...CARVED_PRESETS, ...LIBRARY_PRESETS];

const COLLECTIONS = [
  { id: "all", label: "All", includes: () => true },
  { id: "illustrated", label: "Illustrated", includes: (p: LibraryPreset) => p.variety === "carved" },
  { id: "seals", label: "Seals", includes: (p: LibraryPreset) => ["ring-badge", "hanko-maze", "mascot"].includes(p.variety) },
  { id: "postal", label: "Postal", includes: (p: LibraryPreset) => p.variety === "postal" || p.variety === "postage" },
  { id: "enamel", label: "Enamel", includes: (p: LibraryPreset) => p.finish === "enamel" },
] as const;

const BOOKMARK_KEY = "namestamper-bookmarks";

function BookmarkIcon({ filled = false }: { filled?: boolean }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M6 5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4-6 4Z" />
    </svg>
  );
}

interface LibraryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectPreset: (preset: LibraryPreset) => void;
}

export function LibraryModal({ open, onOpenChange, onSelectPreset }: LibraryModalProps) {
  const [query, setQuery] = React.useState("");
  const [collection, setCollection] = React.useState<(typeof COLLECTIONS)[number]["id"]>("all");
  const [savedOnly, setSavedOnly] = React.useState(false);
  const [bookmarks, setBookmarks] = React.useState<string[]>([]);
  const dialog = React.useRef<HTMLDialogElement>(null);
  const search = React.useRef<HTMLInputElement>(null);
  const grid = React.useRef<HTMLDivElement>(null);
  const titleId = React.useId();

  React.useEffect(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(BOOKMARK_KEY) ?? "[]");
      if (Array.isArray(stored)) {
        setBookmarks(stored.filter((value): value is string => typeof value === "string"));
      }
    } catch {
      // The Library remains usable when browser storage is unavailable.
    }
  }, []);

  React.useEffect(() => {
    const element = dialog.current;
    if (open && element && !element.open) {
      element.showModal();
      if (window.matchMedia("(pointer: fine)").matches) search.current?.focus();
    } else if (!open && element?.open) {
      element.close();
    }
  }, [open]);

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const available = savedOnly ? PRESETS.filter((preset) => bookmarks.includes(preset.id)) : PRESETS;
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const currentCollection = COLLECTIONS.find((item) => item.id === collection) ?? COLLECTIONS[0];
  const filtered = available.filter((preset) => {
    const motif = preset.variety === "carved" ? CARVED_MASCOT_NAMES[preset.mascot] : preset.mascot;
    const text = [preset.title, preset.seed, preset.subtitle, preset.variety, preset.shape, preset.finish, motif].join(" ").toLowerCase();
    return currentCollection.includes(preset) && terms.every((term) => text.includes(term));
  });

  function toggleBookmark(id: string) {
    const next = bookmarks.includes(id) ? bookmarks.filter((value) => value !== id) : [...bookmarks, id];
    setBookmarks(next);
    try {
      localStorage.setItem(BOOKMARK_KEY, JSON.stringify(next));
    } catch {
      // Keep the current selection in memory.
    }
  }

  function openPreset(preset: LibraryPreset) {
    onOpenChange(false);
    onSelectPreset(preset);
  }

  function handleSearchKey(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || !filtered[0]) return;
    if (event.key === "Enter") {
      event.preventDefault();
      openPreset(filtered[0]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      grid.current?.querySelector<HTMLButtonElement>("[data-library-item]")?.focus();
    }
  }

  function handleGridKey(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!(event.target instanceof HTMLButtonElement) || !event.target.hasAttribute("data-library-item") || !grid.current) return;
    const columns = getComputedStyle(grid.current).gridTemplateColumns.split(" ").length;
    const direction = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns }[event.key];
    if (direction === undefined) return;
    event.preventDefault();
    const items = Array.from(grid.current.querySelectorAll<HTMLButtonElement>("[data-library-item]"));
    const next = items.indexOf(event.target) + direction;
    if (next < 0 && event.key === "ArrowUp") search.current?.focus();
    else items[next]?.focus();
  }

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onOpenChange(false);
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false);
      }}
    >
      {open && (
        <div className={styles.catalog}>
          <span id={titleId} className="sr-only">Stamp Library</span>
          <header className={styles.header}>
            <div className={styles.tools}>
              <label className={styles.search}>
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <circle cx="10.8" cy="10.8" r="6.8" />
                  <path d="m16 16 4 4" />
                </svg>
                <input ref={search} type="search" aria-label="Search stamps" placeholder="Search stamps, varieties, mascots..." value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={handleSearchKey} />
              </label>
              <button type="button" className={styles.saved} aria-pressed={savedOnly} onClick={() => { setSavedOnly(!savedOnly); setCollection("all"); }}>
                <BookmarkIcon filled={savedOnly} />
                Bookmarks
              </button>
              <button type="button" className={styles.esc} onClick={() => onOpenChange(false)} aria-label="Close library">
                esc
              </button>
            </div>
          </header>
          <div className={styles.collections} role="group" aria-label="Stamp collections">
            {COLLECTIONS.map((item) => (
              <button key={item.id} type="button" aria-pressed={collection === item.id} onClick={() => setCollection(item.id)}>
                {item.label}
                <span className={styles.count}>{available.filter(item.includes).length}</span>
              </button>
            ))}
          </div>
          <div className={styles.list}>
            {filtered.length ? (
              <div className={styles.grid} ref={grid} onKeyDown={handleGridKey}>
                {filtered.map((preset) => {
                  const saved = bookmarks.includes(preset.id);
                  return (
                    <div className={styles.tile} key={preset.id}>
                      {preset.isNew && (
                        <span className={styles.newTag} aria-label="New">
                          New
                        </span>
                      )}
                      <button type="button" className={styles.item} data-library-item onClick={() => openPreset(preset)}>
                        <span className={styles.preview} aria-hidden="true">
                          <Stamp seed={preset.seed} variety={preset.variety} mascot={preset.mascot} shape={preset.shape} finish={preset.finish} subtitle={preset.subtitle} ink={preset.defaultInk} size={56} wear={preset.variety === "carved" ? 1 : 0} tilt={0} />
                        </span>
                        <span className={styles.name}>{preset.title}</span>
                      </button>
                      <button type="button" className={styles.bookmark} aria-label={`Bookmark ${preset.title}`} aria-pressed={saved} onClick={() => toggleBookmark(preset.id)}>
                        <BookmarkIcon filled={saved} />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className={styles.empty}>
                <strong>{savedOnly && !available.length ? "No bookmarks yet" : "No matching stamps"}</strong>
                <span>{savedOnly && !available.length ? "Save stamps to find them here." : "Try a different search or collection."}</span>
              </div>
            )}
          </div>
          <footer className={styles.footer}>
            <div className={styles.shortcuts}>
              <span><kbd>←</kbd><kbd>↑</kbd><kbd>↓</kbd><kbd>→</kbd> move</span>
              <span><kbd>↵</kbd> open</span>
            </div>
            <span role="status">{filtered.length} {filtered.length === 1 ? "stamp" : "stamps"}</span>
          </footer>
        </div>
      )}
    </dialog>
  );
}

export function downloadMarkPng(svg: string, filename: string) {
  const svgBlob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 480;
    canvas.height = 480;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(img, 0, 0, 480, 480);
      const pngUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = pngUrl;
      a.download = filename;
      a.click();
    }
    URL.revokeObjectURL(url);
  };
  img.src = url;
}

export { generateMark };
