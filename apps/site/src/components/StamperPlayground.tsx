"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import {
  MARK_INKS,
  MASCOT_IDS,
  Stamp,
  type MarkFinish,
  type MarkInk,
  type MarkShapeInput,
  type MarkState,
  type MarkVarietyInput,
  type MarkWear,
  type MascotInput,
} from "@namestamper/react";
import {
  LIBRARY_PRESETS,
  LibraryModal,
  type LibraryPreset,
} from "./LibraryModal";
import { StampStudioModal } from "./StampStudioModal";

type ThemeMode = "system" | "light" | "dark";
type PkgManager = "npm" | "pnpm" | "yarn" | "bun";

const PKG_COMMANDS: Record<PkgManager, string> = {
  npm: "npm i @namestamper/react",
  pnpm: "pnpm add @namestamper/react",
  yarn: "yarn add @namestamper/react",
  bun: "bun add @namestamper/react",
};

const INK_SWATCHES: Record<(typeof MARK_INKS)[number], string> = {
  red: "var(--stamp)",
  black: "var(--stamp-black)",
  indigo: "var(--stamp-indigo)",
  jade: "var(--stamp-jade)",
  gold: "var(--stamp-gold)",
};

interface DeskItem {
  id: string;
  preset: LibraryPreset;
  ink: MarkInk;
  positionClass: string;
  note?: string;
  noteClass?: string;
}

const DESK_ITEMS: DeskItem[] = [
  {
    id: "desk-smile",
    preset: LIBRARY_PRESETS[1]!,
    ink: "indigo",
    positionClass: "left-[8%] top-[13%]",
    note: "Click a stamp to customize",
    noteClass: "-left-2 -top-7 -rotate-6",
  },
  {
    id: "desk-bend",
    preset: LIBRARY_PRESETS[3]!,
    ink: "black",
    positionClass: "left-[5%] top-[46%]",
  },
  {
    id: "desk-coffee",
    preset: LIBRARY_PRESETS[5]!,
    ink: "red",
    positionClass: "left-[12%] bottom-[16%]",
    note: "Drag paper or click to stamp",
    noteClass: "-bottom-7 left-0 -rotate-3",
  },
  {
    id: "desk-postal",
    preset: LIBRARY_PRESETS[0]!,
    ink: "red",
    positionClass: "right-[8%] top-[13%]",
  },
  {
    id: "desk-hanko",
    preset: LIBRARY_PRESETS[2]!,
    ink: "black",
    positionClass: "right-[6%] top-[44%]",
    note: "Recolor from the dock below",
    noteClass: "-bottom-7 right-0 rotate-3",
  },
  {
    id: "desk-job",
    preset: LIBRARY_PRESETS[7]!,
    ink: "jade",
    positionClass: "right-[11%] bottom-[16%]",
  },
  {
    id: "desk-postage",
    preset: LIBRARY_PRESETS[4]!,
    ink: "gold",
    positionClass: "left-[24%] top-[11%]",
  },
  {
    id: "desk-well",
    preset: LIBRARY_PRESETS[6]!,
    ink: "indigo",
    positionClass: "right-[24%] bottom-[13%]",
  },
];

interface PlacedStamp {
  id: string;
  x: number;
  y: number;
  seed: string;
  subtitle: string;
  variety: MarkVarietyInput;
  mascot: MascotInput;
  shape: MarkShapeInput;
  finish: MarkFinish;
  ink: MarkInk;
  wear: MarkWear;
  tilt: number;
}

function CrayonUnderline({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 100 8"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 h-[6px] w-[72px] opacity-80"
    >
      <path
        d="M3 5.2C26 1.8 66 1.5 97 4.4"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StamperPlayground() {
  const [name, setName] = React.useState("SMILE!");
  const [subtitle, setSubtitle] = React.useState("APPROVED • 2026");
  const [variety, setVariety] = React.useState<MarkVarietyInput>("enamel-pin");
  const [mascot, setMascot] = React.useState<MascotInput>("cat");
  const [shape, setShape] = React.useState<MarkShapeInput>("round");
  const [finish, setFinish] = React.useState<MarkFinish>("enamel");
  const [ink, setInk] = React.useState<MarkInk>("red");
  const [wear, setWear] = React.useState<MarkWear>(1);
  const [state, setState] = React.useState<MarkState>("earned");

  const [theme, setTheme] = React.useState<ThemeMode>("system");
  const [pkg, setPkg] = React.useState<PkgManager>("npm");
  const [copiedCmd, setCopiedCmd] = React.useState(false);
  const [libraryOpen, setLibraryOpen] = React.useState(false);
  const [inspectorOpen, setInspectorOpen] = React.useState(false);
  const [placedStamps, setPlacedStamps] = React.useState<PlacedStamp[]>([]);
  const [isPanning, setIsPanning] = React.useState(false);

  // Pannable paper camera (Trazo style)
  const panX = useMotionValue(0);
  const panY = useMotionValue(0);
  const springPanX = useSpring(panX, { stiffness: 340, damping: 32, mass: 0.48 });
  const springPanY = useSpring(panY, { stiffness: 340, damping: 32, mass: 0.48 });
  const dragOrigin = React.useRef<{
    startX: number;
    startY: number;
    basePanX: number;
    basePanY: number;
    moved: boolean;
  } | null>(null);

  React.useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", theme);
    }
  }, [theme]);

  function applyPreset(preset: LibraryPreset, overrideInk?: MarkInk) {
    setName(preset.seed);
    setSubtitle(preset.subtitle);
    setVariety(preset.variety);
    setMascot(preset.mascot);
    setShape(preset.shape);
    setFinish(preset.finish);
    if (overrideInk) setInk(overrideInk);
    setInspectorOpen(true);
  }

  function handleRandomize() {
    const randomPreset =
      LIBRARY_PRESETS[Math.floor(Math.random() * LIBRARY_PRESETS.length)]!;
    const randomInk =
      MARK_INKS[Math.floor(Math.random() * MARK_INKS.length)]!;
    const randomMascot =
      MASCOT_IDS[Math.floor(Math.random() * MASCOT_IDS.length)]!;
    setName(randomPreset.seed);
    setSubtitle(randomPreset.subtitle);
    setVariety(randomPreset.variety);
    setMascot(randomMascot);
    setShape(randomPreset.shape);
    setFinish(randomPreset.finish);
    setInk(randomInk);
  }

  async function handleCopyCmd() {
    await navigator.clipboard.writeText(PKG_COMMANDS[pkg]);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1500);
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    const target = e.target as HTMLElement;
    if (
      target.closest(
        "button, input, select, a, header, main, [data-dock], [data-desk-item], [role='dialog']"
      )
    ) {
      return;
    }
    dragOrigin.current = {
      startX: e.clientX,
      startY: e.clientY,
      basePanX: panX.get(),
      basePanY: panY.get(),
      moved: false,
    };
    setIsPanning(true);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const origin = dragOrigin.current;
    if (!origin) return;
    const dx = e.clientX - origin.startX;
    const dy = e.clientY - origin.startY;
    if (Math.hypot(dx, dy) > 5) {
      origin.moved = true;
    }
    if (origin.moved) {
      panX.set(Math.max(-360, Math.min(360, origin.basePanX + dx)));
      panY.set(Math.max(-240, Math.min(240, origin.basePanY + dy)));
    }
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    const origin = dragOrigin.current;
    dragOrigin.current = null;
    setIsPanning(false);
    if (!origin) return;

    // Short click (< 5px drag) stamps the active stamp right onto the paper!
    if (!origin.moved) {
      const tilt = Number(((Math.random() - 0.5) * 16).toFixed(1));
      setPlacedStamps((prev) => [
        ...prev.slice(-24),
        {
          id: `placed-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          x: e.clientX - panX.get(),
          y: e.clientY - panY.get(),
          seed: name,
          subtitle,
          variety,
          mascot,
          shape,
          finish,
          ink,
          wear: finish === "ink" ? wear : 0,
          tilt,
        },
      ]);
    }
  }

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className={`relative flex min-h-screen w-full flex-col justify-between overflow-hidden pb-24 select-none ${
        isPanning ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Top Bar (Trazo chrome-light pills) */}
      <header className="relative z-30 mx-auto flex w-full max-w-6xl items-center justify-between px-5 pt-5">
        <div className="chrome-light inline-flex items-center gap-2 px-3.5 py-1.5">
          <Stamp
            seed="NS"
            variety="hanko-maze"
            ink="red"
            size={20}
            wear={0}
            tilt={0}
          />
          <span className="text-xs font-semibold tracking-tight">
            namestamper
          </span>
        </div>

        <nav className="hidden items-center gap-6 text-xs font-medium text-[var(--ink-soft)] sm:flex">
          <button
            type="button"
            onClick={() => setLibraryOpen(true)}
            className="transition-colors hover:text-[var(--ink)]"
          >
            Library
          </button>
          <button
            type="button"
            onClick={() => setInspectorOpen((v) => !v)}
            className="transition-colors hover:text-[var(--ink)]"
          >
            Studio
          </button>
        </nav>

        <div className="chrome-light inline-flex items-center gap-0.5 p-1">
          {(["light", "dark", "system"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setTheme(mode)}
              aria-pressed={theme === mode}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium capitalize transition-all ${
                theme === mode
                  ? "bg-[var(--ink)] text-[var(--paper)]"
                  : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </header>

      {/* Pannable Paper World Layer (Desk Stamps, Testimonials, & User-Stamped Marks) */}
      <motion.div
        style={{ x: springPanX, y: springPanY }}
        className="pointer-events-none fixed inset-0 z-10"
      >
        {/* 8 Draggable Desk Stamps (lg+) */}
        <div className="hidden lg:block">
          {DESK_ITEMS.map((item) => (
            <motion.div
              key={item.id}
              data-desk-item
              drag
              dragMomentum={false}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              className={`pointer-events-auto absolute ${item.positionClass} cursor-grab active:cursor-grabbing`}
            >
              <div className="relative">
                {item.note && (
                  <span
                    className={`font-hand pointer-events-none absolute whitespace-nowrap text-xs text-[var(--ink-soft)] ${item.noteClass ?? ""}`}
                  >
                    {item.note}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => applyPreset(item.preset, item.ink)}
                  aria-label={`Customize ${item.preset.title} stamp`}
                  className="rounded-xl p-1 focus-visible:outline-2 focus-visible:outline-[var(--stamp)]"
                >
                  <Stamp
                    seed={item.preset.seed}
                    subtitle={item.preset.subtitle}
                    variety={item.preset.variety}
                    mascot={item.preset.mascot}
                    shape={item.preset.shape}
                    finish={item.preset.finish}
                    ink={item.ink}
                    wear={1}
                    size={102}
                  />
                </button>
              </div>
            </motion.div>
          ))}

          {/* Trazo-style Borderless Testimonials with CrayonUnderline */}
          <motion.div
            data-desk-item
            drag
            dragMomentum={false}
            style={{ rotate: -4 }}
            className="pointer-events-auto absolute left-[16%] top-[27%] flex max-w-[225px] cursor-grab items-center gap-2.5 px-2 py-1.5"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--stamp)] text-xs font-bold text-white shadow-[0_2px_8px_rgba(0,0,0,0.12)]"
            >
              T
            </span>
            <div>
              <p className="font-hand text-xs font-medium leading-snug text-[var(--ink)]">
                &ldquo;Cool project. Instant bookmark :)&rdquo;
              </p>
              <CrayonUnderline color="var(--stamp)" />
              <p className="mt-0.5 text-[10px] text-[var(--ink-soft)]">
                @tilljanek
              </p>
            </div>
          </motion.div>

          <motion.div
            data-desk-item
            drag
            dragMomentum={false}
            style={{ rotate: 3 }}
            className="pointer-events-auto absolute right-[15%] top-[26%] flex max-w-[225px] cursor-grab flex-row-reverse items-center gap-2.5 px-2 py-1.5 text-right"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--stamp-indigo)] text-xs font-bold text-white shadow-[0_2px_8px_rgba(0,0,0,0.12)]"
            >
              D
            </span>
            <div>
              <p className="font-hand text-xs font-medium leading-snug text-[var(--ink)]">
                &ldquo;Enamel pins &amp; ink seals feel alive!&rdquo;
              </p>
              <div className="flex justify-end">
                <CrayonUnderline color="var(--stamp-indigo)" />
              </div>
              <p className="mt-0.5 text-[10px] text-[var(--ink-soft)]">
                @dingyi
              </p>
            </div>
          </motion.div>
        </div>

        {/* User-stamped marks placed by clicking the paper */}
        {placedStamps.map((s) => (
          <motion.div
            key={s.id}
            data-desk-item
            drag
            dragMomentum={false}
            initial={{ scale: 1.45, opacity: 0.25 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 520, damping: 24 }}
            className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing"
            style={{ left: s.x, top: s.y }}
          >
            <Stamp
              seed={s.seed}
              subtitle={s.subtitle}
              variety={s.variety}
              mascot={s.mascot}
              shape={s.shape}
              finish={s.finish}
              ink={s.ink}
              wear={s.wear}
              tilt={s.tilt}
              size={92}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Centered Hero (Trazo + Winkfold) */}
      <main className="relative z-20 mx-auto my-auto flex w-full max-w-xl flex-col items-center px-6 py-10 text-center">
        <p className="font-hand mb-3 text-xs text-[var(--ink-soft)]">
          Click anywhere on paper to stamp · Drag to pan
        </p>

        <h1 className="font-hand text-4xl font-bold leading-[1.1] tracking-tight sm:text-[3.25rem]">
          Hand-crafted stamps
          <br />
          <span className="inline-flex flex-wrap items-center justify-center gap-2.5">
            <span>One</span>
            <motion.button
              type="button"
              onClick={handleRandomize}
              whileHover={{ scale: 1.1, rotate: -4 }}
              whileTap={{ scale: 0.88 }}
              title="Click to roll a new stamp"
              className="inline-flex items-center justify-center rounded-xl focus-visible:outline-2 focus-visible:outline-[var(--stamp)]"
            >
              <Stamp
                seed={name}
                subtitle={subtitle}
                variety={variety}
                mascot={mascot}
                shape={shape}
                finish={finish}
                ink={ink}
                wear={finish === "ink" ? wear : 0}
                state={state}
                size={72}
              />
            </motion.button>
            <span>at a time.</span>
          </span>
        </h1>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--ink-soft)]">
          Postal seals, labyrinth hankos, mascot stamps, and hard-enamel pins.
          Recolor live, export SVG/PNG, or install from npm.
        </p>

        {/* Trazo-style Install Command Card */}
        <div className="chrome-card mt-7 w-full max-w-md overflow-hidden rounded-2xl text-left">
          <div className="flex items-center justify-between border-b border-[var(--line)] px-3 py-2">
            <div className="flex items-center gap-1">
              {(["npm", "pnpm", "yarn", "bun"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPkg(m)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    pkg === m
                      ? "bg-[var(--paper-2)] font-semibold text-[var(--ink)]"
                      : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleCopyCmd}
              className="rounded-md px-2 py-1 text-xs font-medium text-[var(--ink-soft)] hover:text-[var(--ink)]"
            >
              {copiedCmd ? "Copied" : "Copy"}
            </button>
          </div>
          <div className="font-mono-code px-4 py-3 text-xs font-medium text-[var(--ink)]">
            <span className="mr-2 text-[var(--ink-soft)]">$</span>
            {PKG_COMMANDS[pkg]}
          </div>
        </div>

        {/* Sleek Inline Seed Bar */}
        <div className="mt-3.5 flex w-full max-w-md items-center gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label="Stamp seed text"
            placeholder="Type any name or label..."
            className="chrome-card flex-1 rounded-full px-4 py-2 text-xs font-medium text-[var(--ink)] placeholder:text-[var(--ink-soft)] focus-visible:outline-2 focus-visible:outline-[var(--stamp)]"
          />
          <button
            type="button"
            onClick={() => setInspectorOpen(true)}
            className="chrome-light px-4 py-2 text-xs font-semibold text-[var(--ink)]"
          >
            Studio
          </button>
        </div>

        {/* Mobile Stamp Strip */}
        <div className="mt-8 grid w-full grid-cols-4 gap-3 lg:hidden">
          {DESK_ITEMS.slice(0, 4).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => applyPreset(item.preset, item.ink)}
              className="chrome-card flex flex-col items-center rounded-xl p-2"
            >
              <Stamp
                seed={item.preset.seed}
                subtitle={item.preset.subtitle}
                variety={item.preset.variety}
                mascot={item.preset.mascot}
                shape={item.preset.shape}
                finish={item.preset.finish}
                ink={item.ink}
                size={60}
              />
            </button>
          ))}
        </div>
      </main>

      {/* Trazo-style Stamp Studio Modal */}
      <StampStudioModal
        open={inspectorOpen}
        onClose={() => setInspectorOpen(false)}
        name={name}
        setName={setName}
        subtitle={subtitle}
        setSubtitle={setSubtitle}
        variety={variety}
        setVariety={setVariety}
        mascot={mascot}
        setMascot={setMascot}
        shape={shape}
        setShape={setShape}
        finish={finish}
        setFinish={setFinish}
        ink={ink}
        setInk={setInk}
        wear={wear}
        setWear={setWear}
        state={state}
        setState={setState}
        onSelectPreset={(preset) => applyPreset(preset)}
      />

      {/* Trazo Floating Bottom Dock */}
      <div
        data-dock
        className="chrome-light fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 px-3 py-2"
      >
        {/* Recessed Color Swatch Channel */}
        <div className="chrome-recessed flex items-center gap-1.5 px-2 py-1">
          {MARK_INKS.map((swatch) => (
            <button
              key={swatch}
              type="button"
              onClick={() => setInk(swatch)}
              aria-label={`Recolor active stamp ${swatch}`}
              aria-pressed={ink === swatch}
              className={`h-5 w-5 rounded-full transition-transform ${
                ink === swatch
                  ? "scale-115 ring-2 ring-[var(--ink)] ring-offset-2 ring-offset-[var(--paper)]"
                  : "hover:scale-105"
              }`}
              style={{ backgroundColor: INK_SWATCHES[swatch] }}
            />
          ))}
        </div>

        {/* Finish toggle */}
        <button
          type="button"
          onClick={() => setFinish((f) => (f === "ink" ? "enamel" : "ink"))}
          className="rounded-full px-2.5 py-1 text-xs font-semibold capitalize text-[var(--ink)] transition-colors hover:bg-[var(--paper-2)]"
        >
          {finish}
        </button>

        {/* Randomize Dice */}
        <button
          type="button"
          onClick={handleRandomize}
          title="Randomize stamp"
          aria-label="Randomize stamp"
          className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--ink)] transition-colors hover:bg-[var(--paper-2)]"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <rect x="2" y="2" width="12" height="12" rx="2.5" />
            <circle cx="5.5" cy="5.5" r="1" fill="currentColor" stroke="none" />
            <circle cx="10.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
            <circle cx="8" cy="8" r="1" fill="currentColor" stroke="none" />
          </svg>
        </button>

        {/* Library ⌘K */}
        <button
          type="button"
          onClick={() => setLibraryOpen(true)}
          className="chrome-dark flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold"
        >
          <span>Library</span>
          <kbd className="font-mono-code rounded bg-white/15 px-1.5 py-0.5 text-[10px]">
            ⌘K
          </kbd>
        </button>

        {placedStamps.length > 0 && (
          <button
            type="button"
            onClick={() => setPlacedStamps([])}
            className="rounded-full px-2.5 py-1 text-[11px] font-medium text-[var(--ink-soft)] hover:text-[var(--ink)]"
          >
            Clear ({placedStamps.length})
          </button>
        )}
      </div>

      {/* ⌘K Library Modal */}
      <LibraryModal
        open={libraryOpen}
        onOpenChange={setLibraryOpen}
        activeInk={ink}
        onSelectPreset={(preset) => applyPreset(preset)}
      />
    </div>
  );
}
