import type { CSSProperties } from "react";

/**
 * Splits a heading into word spans so CSS can animate them.
 * Each word gets --i (its position) and --dx (its distance from the centre, used by "converge").
 */
export function SplitWords({ text }: { text: string }) {
  const words = text.split(" ");
  const mid = (words.length - 1) / 2;
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="sw">
            <span style={{ "--i": i, "--dx": `${((i - mid) * 0.55).toFixed(2)}em` } as CSSProperties}>{word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}
