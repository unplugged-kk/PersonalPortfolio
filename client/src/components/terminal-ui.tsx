import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode, ComponentProps } from "react";
import { themeConfig } from "@/config/themeConfig";

/* ───────────────────────────────────────────────────────── *
 *  Small, reusable terminal-UI primitives. Everything else
 *  in `client/src/components/` is composed out of these.
 * ───────────────────────────────────────────────────────── */

type DivProps = ComponentProps<"div">;

/** ASCII section heading: "── about ────────────…" */
export function TerminalRule({
  label,
  command,
  className = "",
  id,
}: {
  label: string;
  /** Optional `$ command` shown to the right of the label */
  command?: string;
  className?: string;
  id?: string;
}) {
  return (
    <div className={`term-rule ${className}`} id={id}>
      <span>── {label} ──</span>
      {command && (
        <span className="ml-auto text-[0.72rem] text-muted-foreground/80">
          {themeConfig.promptSymbol} {command}
        </span>
      )}
    </div>
  );
}

/** A line that reads as a shell prompt with optional output below. */
export function TerminalPrompt({
  command,
  children,
  className = "",
}: {
  command: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="term-prompt font-mono text-sm md:text-base">
        <span className="sigil">{themeConfig.promptSymbol}</span>
        <span className="text-foreground">{command}</span>
      </p>
      {children && <div className="mt-2">{children}</div>}
    </div>
  );
}

/** Blinking block cursor — disabled by config or by prefers-reduced-motion. */
export function TerminalCursor() {
  if (!themeConfig.blinkingCursor) return null;
  return <span className="term-cursor" aria-hidden="true" />;
}

/** Bordered panel with corner brackets. */
export function TerminalPanel({
  className = "",
  accent = false,
  children,
  ...rest
}: DivProps & { accent?: boolean }) {
  return (
    <div
      {...rest}
      className={`term-panel ${accent ? "term-panel-accent" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/** Pill-style tag used for tech, certs, achievements. */
export function TerminalTag({
  children,
  accent = false,
  className = "",
}: {
  children: ReactNode;
  accent?: boolean;
  className?: string;
}) {
  return (
    <span className={`term-tag ${accent ? "term-tag-accent" : ""} ${className}`}>
      {children}
    </span>
  );
}

/** Section heading: big mono number + label + short tagline. */
export function SectionHeading({
  index,
  title,
  subtitle,
  command,
}: {
  index: string;
  title: string;
  subtitle?: string;
  command?: string;
}) {
  return (
    <div className="mb-10 md:mb-14">
      <TerminalRule label={title} command={command} />
      <div className="mt-4 flex items-baseline gap-3">
        <span className="text-accent text-sm md:text-base">{index}</span>
        <h2 className="text-2xl md:text-4xl font-bold text-foreground tracking-tight">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="mt-2 text-muted-foreground text-sm md:text-base max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/** A wrapper that fades children in on scroll, honoring reduced motion. */
export function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
