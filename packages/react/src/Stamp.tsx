"use client";

import * as React from "react";
import {
  generateMark,
  type GeneratedMark,
  type MarkOptions,
} from "@namestamper/core";

export interface StampProps extends MarkOptions {
  className?: string;
  style?: React.CSSProperties;
  /** Optional callback when the stamp is clicked or activated via keyboard. */
  onStamp?: (mark: GeneratedMark) => void;
}

/**
 * Renders a deterministic ink stamp or enamel badge from a seed string.
 */
export function Stamp({
  seed,
  shape,
  variety,
  mascot,
  ink,
  finish,
  wear,
  tilt,
  state,
  size,
  image,
  label,
  subtitle,
  ariaLabel,
  className,
  style,
  onStamp,
}: StampProps) {
  const mark = React.useMemo(
    () =>
      generateMark({
        seed,
        shape,
        variety,
        mascot,
        ink,
        finish,
        wear,
        tilt,
        state,
        size,
        image,
        label,
        subtitle,
        ariaLabel,
      }),
    [
      seed,
      shape,
      variety,
      mascot,
      ink,
      finish,
      wear,
      tilt,
      state,
      size,
      image,
      label,
      subtitle,
      ariaLabel,
    ]
  );

  const wrapperClass = [
    "inline-flex items-center justify-center select-none shrink-0",
    onStamp
      ? "cursor-pointer transition-transform duration-150 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-90 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--stamp)] rounded-lg motion-reduce:transition-none"
      : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  if (onStamp) {
    return (
      <button
        type="button"
        onClick={() => onStamp(mark)}
        className={wrapperClass}
        style={{
          width: mark.sizePx,
          height: mark.sizePx,
          ...style,
        }}
        aria-label={ariaLabel ?? `Stamp ${seed || "mark"}`}
      >
        <span
          className="contents"
          dangerouslySetInnerHTML={{ __html: mark.svg }}
        />
      </button>
    );
  }

  return (
    <span
      className={wrapperClass}
      style={{
        width: mark.sizePx,
        height: mark.sizePx,
        ...style,
      }}
      dangerouslySetInnerHTML={{ __html: mark.svg }}
    />
  );
}
