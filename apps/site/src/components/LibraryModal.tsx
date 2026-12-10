"use client";

import * as React from "react";
import { Command } from "cmdk";
import {
  MARK_SHAPES,
  MARK_VARIETIES,
  MASCOT_IDS,
  Stamp,
  generateMark,
  type MarkFinish,
  type MarkInk,
  type MarkShape,
  type MarkVariety,
  type MascotId,
} from "@namestamper/react";

export interface LibraryPreset {
  id: string;
  title: string;
  subtitle: string;
  seed: string;
  variety: MarkVariety;
  mascot: MascotId;
  shape: MarkShape;
  finish: MarkFinish;
}

export const LIBRARY_PRESETS: LibraryPreset[] = [
  {
    id: "postal-cat",
    title: "Postal Cancellation",
    subtitle: "THANK YOU",
    seed: "THANK YOU",
    variety: "postal",
    mascot: "cat",
    shape: "round",
    finish: "ink",
  },
  {
    id: "smile-mizutama",
    title: "Rubber Ring Seal",
    subtitle: "SMILE! 2026",
    seed: "SMILE!",
    variety: "ring-badge",
    mascot: "smile",
    shape: "round",
    finish: "ink",
  },
  {
    id: "labyrinth-hanko",
    title: "Labyrinth Hanko",
    subtitle: "WOOD SEAL",
    seed: "JONAS SODER",
    variety: "hanko-maze",
    mascot: "spark",
    shape: "rect",
    finish: "ink",
  },
  {
    id: "do-not-bend",
    title: "Kraft Mascot Stamp",
    subtitle: "DO NOT BEND",
    seed: "DO NOT BEND",
    variety: "mascot",
    mascot: "cat",
    shape: "clover",
    finish: "ink",
  },
  {
    id: "postage-sun",
    title: "Perforated Postage",
    subtitle: "AIR MAIL",
    seed: "AIR MAIL",
    variety: "postage",
    mascot: "sun",
    shape: "rect",
    finish: "ink",
  },
  {
    id: "coffee-enamel",
    title: "Clover Enamel Pin",
    subtitle: "CAFFEINE",
    seed: "COFFEE CLUB",
    variety: "enamel-pin",
    mascot: "coffee",
    shape: "clover",
    finish: "enamel",
  },
  {
    id: "well-done-pin",
    title: "Heart Enamel Badge",
    subtitle: "WELL DONE",
    seed: "WELL DONE",
    variety: "enamel-pin",
    mascot: "heart",
    shape: "round",
    finish: "enamel",
  },
  {
    id: "good-job-pin",
    title: "Book Shield Pin",
    subtitle: "GOOD JOB",
    seed: "GOOD JOB",
    variety: "enamel-pin",
    mascot: "book",
    shape: "shield",
    finish: "enamel",
  },
  {
    id: "die-cut-cat",
    title: "Die-Cut Cat Pin",
    subtitle: "",
    seed: "Lucky Cat",
    variety: "die-cut",
    mascot: "cat",
    shape: "round",
    finish: "enamel",
  },
];

interface LibraryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeInk: MarkInk;
  onSelectPreset: (preset: LibraryPreset) => void;
}

export function LibraryModal({
  open,
  onOpenChange,
  activeInk,
  onSelectPreset,
}: LibraryModalProps) {
  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Stamp library"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-20 backdrop-blur-[2px]"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border-2 border-[var(--ink)] bg-[var(--paper)] hard-shadow"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Stamp Library">
          <div className="flex items-center border-b border-[var(--line)] px-4">
            <span className="text-xs font-bold text-[var(--ink-soft)]">⌘K</span>
            <Command.Input
              autoFocus
              placeholder="Search stamp varieties, mascots, or shapes..."
              className="w-full bg-transparent px-3 py-3.5 text-sm text-[var(--ink)] outline-none placeholder:text-[var(--ink-soft)]"
            />
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="rounded border border-[var(--line)] px-2 py-0.5 text-[11px] text-[var(--ink-soft)] hover:text-[var(--ink)]"
            >
              ESC
            </button>
          </div>

          <Command.List className="max-h-[60vh] overflow-y-auto p-4">
            <Command.Empty className="py-10 text-center text-xs text-[var(--ink-soft)]">
              No matching stamps found.
            </Command.Empty>

            <Command.Group
              heading="Stamp & Enamel Varieties"
              className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-soft)]"
            >
              <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {LIBRARY_PRESETS.map((preset) => (
                  <Command.Item
                    key={preset.id}
                    value={`${preset.title} ${preset.variety} ${preset.mascot} ${preset.shape}`}
                    onSelect={() => {
                      onSelectPreset(preset);
                      onOpenChange(false);
                    }}
                    className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--paper-2)] p-3 text-center transition-colors hover:border-[var(--ink)] data-[selected=true]:border-[var(--stamp)] data-[selected=true]:bg-[var(--paper)]"
                  >
                    <Stamp
                      seed={preset.seed}
                      variety={preset.variety}
                      mascot={preset.mascot}
                      shape={preset.shape}
                      finish={preset.finish}
                      ink={activeInk}
                      subtitle={preset.subtitle}
                      size="md"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[var(--ink)]">
                        {preset.title}
                      </p>
                      <p className="text-[10px] text-[var(--ink-soft)]">
                        {preset.variety === "die-cut" ? "die-cut" : `${preset.variety} · ${preset.shape}`}
                      </p>
                    </div>
                  </Command.Item>
                ))}
              </div>
            </Command.Group>

            <Command.Group
              heading="All Mascots & Silhouettes"
              className="mt-6 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-soft)]"
            >
              <div className="mt-2 flex flex-wrap gap-2">
                {MASCOT_IDS.map((m, i) => {
                  const shape = MARK_SHAPES[i % MARK_SHAPES.length]!;
                  const variety = MARK_VARIETIES[i % MARK_VARIETIES.length]!;
                  return (
                    <Command.Item
                      key={m}
                      value={`mascot ${m} ${shape} ${variety}`}
                      onSelect={() => {
                        onSelectPreset({
                          id: `mascot-${m}`,
                          title: m.toUpperCase(),
                          subtitle: "2026",
                          seed: m.toUpperCase(),
                          variety: "ring-badge",
                          mascot: m,
                          shape,
                          finish: "ink",
                        });
                        onOpenChange(false);
                      }}
                      className="flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--paper-2)] px-2.5 py-1.5 text-xs text-[var(--ink)] hover:border-[var(--ink)]"
                    >
                      <span
                        className="inline-block h-2 w-2 rounded-full bg-[var(--stamp)]"
                        aria-hidden="true"
                      />
                      <span>{m}</span>
                    </Command.Item>
                  );
                })}
              </div>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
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
