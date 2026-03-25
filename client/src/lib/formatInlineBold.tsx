import type { ReactNode } from "react";

/** Renders `text` with segments wrapped in ** as <strong>. */
export function formatInlineBold(text: string): ReactNode[] {
  const parts = text.split(/\*\*/);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i}>{part}</strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}
