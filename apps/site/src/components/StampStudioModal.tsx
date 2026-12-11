"use client";

import * as React from "react";
import {
  MARK_INKS,
  MARK_SHAPES,
  MARK_VARIETIES,
  MASCOT_IDS,
  Stamp,
  generateMark,
  type MarkFinish,
  type MarkInk,
  type MarkShapeInput,
  type MarkState,
  type MarkVarietyInput,
  type MarkWear,
  type MascotInput,
} from "@namestamper/react";
import {
  CARVED_MASCOT_NAMES,
  CARVED_PRESETS,
  LIBRARY_PRESETS,
  downloadMarkPng,
  type LibraryPreset,
} from "./LibraryModal";
import { prepareStampImage } from "./stamp-image";

const INK_SWATCHES: Record<(typeof MARK_INKS)[number], string> = {
  red: "var(--stamp)",
  black: "var(--stamp-black)",
  indigo: "var(--stamp-indigo)",
  jade: "var(--stamp-jade)",
  gold: "var(--stamp-gold)",
};

const SIZE_STEPS = [32, 48, 64, 96, 128] as const;
type CodeTab = "react" | "vue" | "svelte" | "js";

function ReactLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278z" />
    </svg>
  );
}

function VueLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M0 2.4h4.8L12 15 19.2 2.4H24L12 23.2 0 2.4Zm5.9 0h3.3L12 7.2l2.8-4.8h3.3L12 13 5.9 2.4Z" />
    </svg>
  );
}

function SvelteLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M10.354 21.125a4.44 4.44 0 0 1-4.765-1.767 4.109 4.109 0 0 1-.703-3.107 3.898 3.898 0 0 1 .134-.522l.105-.321.287.21a7.21 7.21 0 0 0 2.186 1.092l.208.063-.02.208a1.253 1.253 0 0 0 .226.83 1.337 1.337 0 0 0 1.435.533 1.231 1.231 0 0 0 .343-.15l5.59-3.562a1.164 1.164 0 0 0 .524-.778 1.242 1.242 0 0 0-.211-.937 1.338 1.338 0 0 0-1.435-.533 1.23 1.23 0 0 0-.343.15l-2.133 1.36a4.078 4.078 0 0 1-1.135.499 4.44 4.44 0 0 1-4.765-1.766 4.108 4.108 0 0 1-.702-3.108 3.855 3.855 0 0 1 1.742-2.582l5.589-3.563a4.072 4.072 0 0 1 1.135-.499 4.44 4.44 0 0 1 4.765 1.767 4.109 4.109 0 0 1 .703 3.107 3.943 3.943 0 0 1-.134.522l-.105.321-.286-.21a7.204 7.204 0 0 0-2.187-1.093l-.208-.063.02-.207a1.255 1.255 0 0 0-.226-.831 1.337 1.337 0 0 0-1.435-.532 1.231 1.231 0 0 0-.343.15L8.62 9.368a1.162 1.162 0 0 0-.524.778 1.24 1.24 0 0 0 .211.937 1.338 1.338 0 0 0 1.435.533 1.235 1.235 0 0 0 .344-.151l2.132-1.36a4.067 4.067 0 0 1 1.135-.498 4.44 4.44 0 0 1 4.765 1.766 4.108 4.108 0 0 1 .702 3.108 3.857 3.857 0 0 1-1.742 2.583l-5.589 3.562a4.072 4.072 0 0 1-1.135.499Z" />
    </svg>
  );
}

function JavaScriptLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" />
    </svg>
  );
}

/**
 * Trazo-inspired tick-mark Rotation Dial with -90° / +90° buttons and drag support.
 */
function RotationDial({
  value,
  onChange,
}: {
  value: number;
  onChange: (angle: number) => void;
}) {
  const dragRef = React.useRef<{ startX: number; startAngle: number } | null>(
    null
  );

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { startX: e.clientX, startAngle: value };
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const next = Math.max(
      -180,
      Math.min(180, Math.round(dragRef.current.startAngle + dx / 1.5))
    );
    onChange(Math.abs(next) <= 2 ? 0 : next);
  }

  function handlePointerUp() {
    dragRef.current = null;
  }

  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => onChange(((value - 90 + 180) % 360) - 180)}
        title="Rotate -90°"
        aria-label="Rotate -90 degrees"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--line)] bg-[var(--paper-2)] text-[11px] text-[var(--ink-soft)] hover:text-[var(--ink)]"
      >
        ↺
      </button>
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onDoubleClick={() => onChange(0)}
        title="Drag to rotate · Double-click to reset"
        className="relative flex h-7 flex-1 cursor-ew-resize items-center justify-center overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--paper-2)]/70 select-none"
      >
        <div
          className="flex items-center gap-2 transition-transform duration-75"
          style={{ transform: `translateX(${-value * 0.6}px)` }}
        >
          {Array.from({ length: 25 }, (_, i) => (
            <span
              key={i}
              className={`w-px rounded-full ${
                i === 12
                  ? "h-4 bg-[var(--ink)]"
                  : i % 3 === 0
                    ? "h-3 bg-[var(--ink-soft)]/70"
                    : "h-2 bg-[var(--ink-soft)]/35"
              }`}
            />
          ))}
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-[var(--stamp)]"
        />
      </div>
      <button
        type="button"
        onClick={() => onChange(((value + 90 + 180) % 360) - 180)}
        title="Rotate +90°"
        aria-label="Rotate +90 degrees"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--line)] bg-[var(--paper-2)] text-[11px] text-[var(--ink-soft)] hover:text-[var(--ink)]"
      >
        ↻
      </button>
    </div>
  );
}

interface StampStudioModalProps {
  open: boolean;
  onClose: () => void;
  name: string;
  setName: (v: string) => void;
  image?: string;
  setImage: (image?: string) => void;
  subtitle: string;
  setSubtitle: (v: string) => void;
  variety: MarkVarietyInput;
  setVariety: (v: MarkVarietyInput) => void;
  mascot: MascotInput;
  setMascot: (v: MascotInput) => void;
  shape: MarkShapeInput;
  setShape: (v: MarkShapeInput) => void;
  finish: MarkFinish;
  setFinish: (v: MarkFinish) => void;
  ink: MarkInk;
  setInk: (v: MarkInk) => void;
  wear: MarkWear;
  setWear: (v: MarkWear) => void;
  state: MarkState;
  setState: (v: MarkState) => void;
  onSelectPreset: (preset: LibraryPreset) => void;
}

export function StampStudioModal({
  open,
  onClose,
  name,
  setName,
  image,
  setImage,
  subtitle,
  setSubtitle,
  variety,
  setVariety,
  mascot,
  setMascot,
  shape,
  setShape,
  finish,
  setFinish,
  ink,
  setInk,
  wear,
  setWear,
  state,
  setState,
  onSelectPreset,
}: StampStudioModalProps) {
  const [previewSize, setPreviewSize] = React.useState<number>(96);
  const [rotateDeg, setRotateDeg] = React.useState<number>(0);
  const [previewDark, setPreviewDark] = React.useState(false);
  const [codeTab, setCodeTab] = React.useState<CodeTab>("react");
  const [copiedSvg, setCopiedSvg] = React.useState(false);
  const [copiedCode, setCopiedCode] = React.useState(false);

  const [uploadError, setUploadError] = React.useState("");
  const [uploading, setUploading] = React.useState(false);
  const uploadVersion = React.useRef(0);
  const fileInput = React.useRef<HTMLInputElement>(null);

  function resetUpload() {
    uploadVersion.current++;
    setUploading(false);
    setUploadError("");
  }

  function closeStudio() {
    resetUpload();
    onClose();
  }

  async function uploadImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const version = ++uploadVersion.current;
    setUploadError("");
    setUploading(true);
    try {
      const png = await prepareStampImage(file);
      if (version !== uploadVersion.current) return;
      setImage(png);
      setName(file.name.replace(/\.[^.]+$/, "").trim() || "Custom stamp");
    } catch (error) {
      if (version === uploadVersion.current) {
        setUploadError(error instanceof Error && !(error instanceof DOMException)
          ? error.message
          : "This image could not be opened.");
      }
    } finally {
      if (version === uploadVersion.current) setUploading(false);
    }
  }

  const activeMark = React.useMemo(
    () =>
      generateMark({
        seed: name,
        image,
        subtitle,
        variety,
        mascot,
        shape,
        finish,
        ink,
        wear: finish === "ink" ? wear : 0,
        tilt: rotateDeg,
        state,
        size: previewSize,
      }),
    [
      name,
      image,
      subtitle,
      variety,
      mascot,
      shape,
      finish,
      ink,
      wear,
      rotateDeg,
      state,
      previewSize,
    ]
  );

  if (!open) return null;

  const filename = (name.trim().toLowerCase().replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/^-+|-+$/g, "")) || "mark";
  const options = {
    seed: name,
    subtitle,
    variety,
    shape,
    mascot,
    finish,
    ink: String(ink),
    size: previewSize,
    tilt: rotateDeg,
    wear: activeMark.wear,
    state,
  };
  const props = Object.entries(options);
  const opts = props.map(([key, value]) => `${key}: ${JSON.stringify(value)}`).join(", ");
  const reactProps = props.map(([key, value]) => `  ${key}={${JSON.stringify(value)}}`).join("\n");
  const snippets: Record<CodeTab, string> = {
    react: `import { Stamp } from "@namestamper/react";\n\n<Stamp\n${reactProps}\n/>`,
    vue: `<script setup>\nimport { renderMarkSvg } from "@namestamper/core";\nconst svg = renderMarkSvg({ ${opts} });\n</script>\n\n<template><div v-html="svg" /></template>`,
    svelte: `<script>\n  import { renderMarkSvg } from "@namestamper/core";\n  const svg = renderMarkSvg({ ${opts} });\n</script>\n\n{@html svg}`,
    js: `import { renderMarkSvg } from "@namestamper/core";\n\ndocument.querySelector("#stamp").innerHTML =\n  renderMarkSvg({ ${opts} });`,
  };
  const alt = (name || "Custom stamp").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const activeCode = image
    ? `<img src="/${filename}.svg" alt="${alt}" width="${previewSize}" height="${previewSize}" />`
    : snippets[codeTab];

  async function handleCopySvg() {
    await navigator.clipboard.writeText(activeMark.svg);
    setCopiedSvg(true);
    setTimeout(() => setCopiedSvg(false), 1500);
  }

  async function handleCopyCode() {
    await navigator.clipboard.writeText(activeCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1500);
  }

  function handleDownloadSvg() {
    const blob = new Blob([activeMark.svg], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Stamp studio"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-[2px]"
      onClick={closeStudio}
    >
      <div
        className="chrome-card max-h-[calc(100dvh-2rem)] w-full max-w-[520px] overflow-y-auto rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={closeStudio}
              aria-label="Back"
              className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--ink-soft)] transition-colors hover:bg-[var(--paper-2)] hover:text-[var(--ink)]"
            >
              ←
            </button>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-label="Stamp name"
              className="bg-transparent text-sm font-semibold text-[var(--ink)] outline-none placeholder:text-[var(--ink-soft)]"
              placeholder="Stamp name..."
            />
          </div>

          <button
            type="button"
            onClick={closeStudio}
            aria-label="Close studio"
            className="flex h-7 w-7 items-center justify-center rounded-full text-sm text-[var(--ink-soft)] transition-colors hover:bg-[var(--paper-2)] hover:text-[var(--ink)]"
          >
            ✕
          </button>
        </div>

        <div className="px-5 pb-5">
          {/* Dotted-Paper Preview */}
          <div
            data-theme={previewDark ? "dark" : "light"}
            className="paper-desk relative flex h-48 w-full items-center justify-center rounded-2xl border border-[var(--line)] transition-colors"
          >
            <button
              type="button"
              onClick={() => setPreviewDark((d) => !d)}
              title="Toggle preview paper theme"
              aria-label="Toggle preview paper theme"
              className="chrome-light absolute right-3 top-3 flex h-7 w-7 items-center justify-center text-xs text-[var(--ink)]"
            >
              {previewDark ? "☀" : "☾"}
            </button>

            <Stamp
              seed={name}
              image={image}
              subtitle={subtitle}
              variety={variety}
              mascot={mascot}
              shape={shape}
              finish={finish}
              ink={ink}
              wear={finish === "ink" ? wear : 0}
              tilt={rotateDeg}
              state={state}
              size={previewSize}
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
            <input
              ref={fileInput}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              aria-label="Stamp image file"
              hidden
              onChange={uploadImage}
            />
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              disabled={uploading}
              className="rounded-lg border border-[var(--line)] bg-[var(--paper-2)] px-2.5 py-1 font-medium disabled:opacity-50"
            >
              {uploading ? "Preparing image…" : image ? "Replace image" : "Upload image"}
            </button>
            {image && (
              <button
                type="button"
                onClick={() => {
                  resetUpload();
                  setImage(undefined);
                }}
                className="px-1 py-1 text-[var(--ink-soft)] hover:text-[var(--ink)]"
              >
                Remove image
              </button>
            )}
            <span className="text-[var(--ink-soft)]">Use a transparent image for a shaped edge.</span>
            {uploadError && <p role="alert" className="w-full text-[var(--stamp)]">{uploadError}</p>}
          </div>

          {/* Controls */}
          <div className="mt-4 space-y-3 text-xs">
            {/* Stamp Text Row */}
            <div className="grid grid-cols-[68px_1fr] items-center gap-3">
              <label
                htmlFor="studio-stamp-text"
                className="font-medium text-[var(--ink-soft)]"
              >
                Text
              </label>
              <input
                id="studio-stamp-text"
                type="text"
                value={name}
                disabled={!!image}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type text inside stamp..."
                className="rounded-lg border border-[var(--line)] bg-[var(--paper-2)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] placeholder:text-[var(--ink-soft)] focus-visible:border-[var(--ink)] focus-visible:outline-none disabled:opacity-50"
              />
            </div>

            {/* Size Row */}
            <div className="grid grid-cols-[68px_1fr_44px] items-center gap-3">
              <span className="font-medium text-[var(--ink-soft)]">Size</span>
              <div className="flex items-center gap-2">
                {SIZE_STEPS.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setPreviewSize(sz)}
                    className={`h-2.5 flex-1 rounded-full transition-colors ${
                      previewSize === sz
                        ? "bg-[var(--ink)]"
                        : "bg-[var(--line)] hover:bg-[var(--ink-soft)]"
                    }`}
                    aria-label={`Set size ${sz}px`}
                  />
                ))}
              </div>
              <span className="font-mono-code text-right text-[11px] text-[var(--ink-soft)]">
                {previewSize}px
              </span>
            </div>

            {/* Rotate Row (Tick-Mark Dial) */}
            <div className="grid grid-cols-[68px_1fr_44px] items-center gap-3">
              <span className="font-medium text-[var(--ink-soft)]">Rotate</span>
              <RotationDial value={rotateDeg} onChange={setRotateDeg} />
              <span className="font-mono-code text-right text-[11px] text-[var(--ink-soft)]">
                {rotateDeg}°
              </span>
            </div>

            {/* Color & Finish Row */}
            <div className="grid grid-cols-[68px_1fr_auto] items-center gap-3">
              <span className="font-medium text-[var(--ink-soft)]">Color</span>
              <div className="flex items-center gap-2">
                {MARK_INKS.map((swatch) => (
                  <button
                    key={swatch}
                    type="button"
                    onClick={() => {
                      setInk(swatch);
                      if (state === "locked") setState("earned");
                    }}
                    aria-label={`Color ${swatch}`}
                    className={`h-5 w-5 rounded-full transition-transform ${
                      ink === swatch
                        ? "scale-115 ring-2 ring-[var(--ink)] ring-offset-2 ring-offset-[var(--paper)]"
                        : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: INK_SWATCHES[swatch] }}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = finish === "ink" ? "enamel" : "ink";
                  setFinish(next);
                  if (next === "ink" && state === "locked") setState("earned");
                }}
                className="rounded-full border border-[var(--line)] bg-[var(--paper-2)] px-2.5 py-0.5 text-[11px] font-medium capitalize text-[var(--ink)]"
              >
                {finish}
              </button>
            </div>

            {/* Visual Variety / Mascot / Shape Pickers */}
            {!image && (
              <div className="space-y-2.5 pt-1">
                {/* Style / Variety Pills */}
                <div className="grid grid-cols-[68px_1fr] items-start gap-3">
                  <span className="pt-1 font-medium text-[var(--ink-soft)]">Style</span>
                  <div className="flex flex-wrap items-center gap-1">
                    {(
                      [
                        { id: "carved", label: "Carved" },
                        { id: "ring-badge", label: "Ring" },
                        { id: "enamel-pin", label: "Enamel" },
                        { id: "postal", label: "Postal" },
                        { id: "postage", label: "Postage" },
                        { id: "hanko-maze", label: "Hanko" },
                        { id: "die-cut", label: "Die-cut" },
                      ] as const
                    ).map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => {
                          setVariety(v.id);
                          if (v.id === "die-cut" || v.id === "enamel-pin") setFinish("enamel");
                          else if (v.id === "carved") {
                            setFinish("ink");
                            if (state === "locked") setState("earned");
                          }
                        }}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                          variety === v.id
                            ? "bg-[var(--ink)] text-[var(--paper)]"
                            : "bg-[var(--paper-2)] text-[var(--ink-soft)] hover:text-[var(--ink)]"
                        }`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Visual Mascot Grid (no horizontal scrollbar) */}
                {variety !== "hanko-maze" && (
                  <div className="grid grid-cols-[68px_1fr] items-start gap-3">
                    <span className="pt-1.5 font-medium text-[var(--ink-soft)]">Mascot</span>
                    <div className="flex flex-wrap items-center gap-1">
                      {MASCOT_IDS.map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setMascot(m)}
                          title={variety === "carved" ? CARVED_MASCOT_NAMES[m] : m}
                          aria-label={`Mascot ${m}`}
                          className={`rounded-xl p-0.5 transition-all ${
                            mascot === m
                              ? "bg-[var(--paper-2)] ring-2 ring-[var(--ink)]"
                              : "opacity-75 hover:opacity-100"
                          }`}
                        >
                          <Stamp
                            seed={m.toUpperCase()}
                            variety="carved"
                            mascot={m}
                            shape="round"
                            finish="ink"
                            ink={ink}
                            size={28}
                            wear={0}
                            tilt={0}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Shape Pills */}
                {variety !== "die-cut" && variety !== "postal" && variety !== "postage" && variety !== "hanko-maze" && (
                  <div className="grid grid-cols-[68px_1fr] items-start gap-3">
                    <span className="pt-0.5 font-medium text-[var(--ink-soft)]">Shape</span>
                    <div className="flex flex-wrap items-center gap-1">
                      {MARK_SHAPES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setShape(s)}
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize transition-colors ${
                            shape === s
                              ? "bg-[var(--ink)] text-[var(--paper)]"
                              : "bg-[var(--paper-2)] text-[var(--ink-soft)] hover:text-[var(--ink)]"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Subtitle & Wear / State */}
            <div className="grid grid-cols-[1fr_auto] items-center gap-2">
              <input
                type="text"
                value={subtitle}
                disabled={!!image || variety === "die-cut" || variety === "carved"}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Ring subtitle (e.g. APPROVED • 2026)"
                aria-label="Ring subtitle"
                className="rounded-lg border border-[var(--line)] bg-[var(--paper-2)] px-2.5 py-1.5 text-[11px] text-[var(--ink)] placeholder:text-[var(--ink-soft)]"
              />
              {finish === "ink" ? (
                <div className="flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--paper-2)] px-2.5 py-1">
                  <span className="text-[10px] text-[var(--ink-soft)]">
                    Wear
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={3}
                    step={1}
                    value={wear}
                    onChange={(e) =>
                      setWear(Number(e.target.value) as MarkWear)
                    }
                    className="w-14 accent-[var(--ink)]"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setState(state === "locked" ? "earned" : "locked")
                  }
                  className="rounded-lg border border-[var(--line)] bg-[var(--paper-2)] px-2.5 py-1.5 text-[11px] capitalize text-[var(--ink)]"
                >
                  {state === "locked" ? "Locked (Silver)" : "Earned"}
                </button>
              )}
            </div>
          </div>

          {/* Usage + 4 Framework Tabs (React, Vue, Svelte, JS) */}
          <div className="mt-5 border-t border-[var(--line)] pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--ink)]">
                &lt;/&gt; Usage
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopySvg}
                  className="rounded-lg border border-[var(--line)] bg-[var(--paper)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink)] hover:bg-[var(--paper-2)]"
                >
                  {copiedSvg ? "Copied" : "Copy SVG"}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="rounded-lg border border-[var(--line)] bg-[var(--paper)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink)] hover:bg-[var(--paper-2)]"
                >
                  SVG
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadMarkPng(
                      activeMark.svg,
                      `${filename}.png`
                    )
                  }
                  className="rounded-lg border border-[var(--line)] bg-[var(--paper)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink)] hover:bg-[var(--paper-2)]"
                >
                  PNG
                </button>
              </div>
            </div>

            {image && <p className="mt-2 text-[11px] text-[var(--ink-soft)]">Download the SVG and place it in your website’s public folder.</p>}
            <div className="mt-2.5 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--paper-2)]/60">
              <div className="flex items-center justify-between border-b border-[var(--line)] px-3 py-1.5">
                <div className="flex items-center gap-1">
                  {image ? <span className="px-2 text-[11px]">HTML</span> : (
                    [
                      { id: "react", label: "React", Icon: ReactLogo },
                      { id: "vue", label: "Vue", Icon: VueLogo },
                      { id: "svelte", label: "Svelte", Icon: SvelteLogo },
                      { id: "js", label: "JS", Icon: JavaScriptLogo },
                    ] as const
                  ).map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setCodeTab(id)}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                        codeTab === id
                          ? "bg-[var(--paper)] text-[var(--ink)] shadow-2xs"
                          : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
                      }`}
                    >
                      <Icon className="h-3 w-3" />
                      {codeTab === id && <span>{label}</span>}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="text-[11px] font-medium text-[var(--ink-soft)] hover:text-[var(--ink)]"
                >
                  {copiedCode ? "Copied" : "Copy"}
                </button>
              </div>
              <pre className="font-mono-code max-h-40 overflow-auto p-3 text-[11px] leading-relaxed text-[var(--ink)]">
                <code>{activeCode}</code>
              </pre>
            </div>
          </div>

          {/* Related Stamps Footer */}
          <div className="mt-4 flex items-center justify-between border-t border-[var(--line)] pt-3">
            <span className="text-[11px] font-medium text-[var(--ink-soft)]">
              Related
            </span>
            <div className="flex items-center gap-1.5">
              {(variety === "carved" ? CARVED_PRESETS : LIBRARY_PRESETS).slice(0, 6).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    resetUpload();
                    onSelectPreset(preset);
                  }}
                  title={preset.title}
                  className="rounded-lg p-0.5 transition-transform hover:scale-110"
                >
                  <Stamp
                    seed={preset.seed}
                    subtitle={preset.subtitle}
                    variety={preset.variety}
                    mascot={preset.mascot}
                    shape={preset.shape}
                    finish={preset.finish}
                    ink={ink}
                    size={28}
                    wear={0}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
