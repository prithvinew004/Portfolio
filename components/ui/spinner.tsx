import type { CSSProperties } from "react";
import styles from "./spinner.module.css";

/*
 * Spinner adapted from https://github.com/navidjaberi/vue-smart-loading-kit
 *
 * MIT License
 *
 * Copyright (c) 2026 Navid Jaberi
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

const variants = ["circle", "dots", "pulse", "bars", "ring", "orbit", "pulse-dots", "orbit-dots", "arc"] as const;
type SpinnerVariant = (typeof variants)[number];
type SpinnerVariantInput = SpinnerVariant | "pulseDots" | "orbitDots";

export type SpinnerProps = {
  variant?: SpinnerVariantInput;
  /** @deprecated Use variant. */
  type?: SpinnerVariantInput;
  size?: number | string;
  color?: string;
  speed?: number;
  thickness?: number;
  track?: boolean | string;
  label?: string;
  /** A number from 0 to 100 turns the arc into a determinate indicator. */
  value?: number;
};

function SpinnerArc({ progress, size, thickness, track }: {
  progress: number | undefined;
  size: number | string;
  thickness: number;
  track: string;
}) {
  const pixels = typeof size === "number" || /^\s*-?\d*\.?\d+px\s*$/.test(size) ? parseFloat(String(size)) : 44;
  const strokeWidth = pixels > 0 ? thickness * 44 / pixels : thickness;
  const circle = { cx: 22, cy: 22, r: Math.max(1, 22 - strokeWidth / 2), fill: "none", strokeWidth };

  return (
    <svg viewBox="0 0 44 44" className={progress === undefined ? styles.indeterminateArc : styles.arc}>
      {track !== "transparent" && <circle {...circle} stroke={track} />}
      <circle
        {...circle}
        className={styles.arcBar}
        pathLength={100}
        stroke="currentColor"
        strokeLinecap={progress === 0 ? "butt" : "round"}
        strokeDasharray={progress === undefined ? undefined : `${progress} 100`}
      />
    </svg>
  );
}

function SpinnerGraphic({ variant, size, thickness, track, progress }: {
  variant: SpinnerVariant;
  size: number | string;
  thickness: number;
  track: string;
  progress: number | undefined;
}) {
  switch (variant) {
    case "circle":
      return <span className={styles.circle} />;
    case "ring":
      return (
        <>
          <span className={styles.track} />
          {[0.45, 0.3, 0.15, 0].map((phase) => (
            <span key={phase} className={styles.ringSegment} style={{ "--spinner-phase": -phase } as CSSProperties} />
          ))}
        </>
      );
    case "pulse":
      return <><span className={styles.pulseWave} /><span className={styles.pulseCore} /></>;
    case "orbit":
      return <><span className={styles.orbitTrack} /><span className={styles.orbitRotator}><span /></span></>;
    case "orbit-dots":
      return (
        <span className={styles.orbitDots}>
          {[0, 1, 2].map((index) => (
            <span key={index} className={styles.orbitDot} style={{ "--spinner-index": index } as CSSProperties}>
              <span />
            </span>
          ))}
        </span>
      );
    case "arc":
      return <SpinnerArc progress={progress} size={size} thickness={thickness} track={track} />;
    default:
      return (
        <span className={styles[variant === "pulse-dots" ? "pulseDots" : variant]}>
          {Array.from({ length: variant === "bars" ? 5 : 3 }, (_, index) => (
            <span key={index} style={{ "--spinner-index": index } as CSSProperties} />
          ))}
        </span>
      );
  }
}

export default function Spinner({
  variant,
  type,
  size = 40,
  color = "currentColor",
  speed = 1,
  thickness = 4,
  track,
  label,
  value,
}: SpinnerProps) {
  const requested = (variant ?? type ?? "circle").replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
  const selected = variants.find((name) => name === requested) ?? "circle";
  const progress = selected === "arc" && value !== undefined && Number.isFinite(value)
    ? Math.min(100, Math.max(0, value))
    : undefined;
  const showTrack = track ?? selected === "circle";
  const trackColor = showTrack === true ? "color-mix(in srgb, currentColor 20%, transparent)" : showTrack || "transparent";
  const period = Number.isFinite(speed) && speed > 0 ? 1 / speed : 1;

  return (
    <span
      className={styles.spinner}
      role={label ? (progress === undefined ? "status" : "progressbar") : undefined}
      aria-hidden={label ? undefined : true}
      aria-label={progress === undefined ? undefined : label}
      aria-valuenow={label ? progress : undefined}
    >
      <span
        aria-hidden="true"
        className={styles.graphic}
        style={{
          width: size,
          height: size,
          color,
          "--spinner-period": `${period}s`,
          "--spinner-thickness": `${thickness}px`,
          "--spinner-track": trackColor,
        } as CSSProperties}
      >
        <SpinnerGraphic variant={selected} size={size} thickness={thickness} track={trackColor} progress={progress} />
      </span>
      {label && progress === undefined && <span className="sr-only">{label}</span>}
    </span>
  );
}
