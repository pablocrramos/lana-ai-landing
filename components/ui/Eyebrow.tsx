import { type ReactNode } from "react";
import { clsx } from "@/lib/clsx";

type Tone = "light" | "dark";

type Props = {
  children: ReactNode;
  className?: string;
  tone?: Tone;
};

export function Eyebrow({ children, className, tone = "light" }: Props) {
  return (
    <div
      className={clsx(
        "inline-flex items-center gap-2",
        "font-sans font-medium",
        "text-[length:var(--text-micro)] uppercase tracking-[var(--tracking-eyebrow)]",
        tone === "dark" ? "text-ink-4" : "text-ink-2",
        className,
      )}
    >
      <span
        aria-hidden
        className="inline-block h-1 w-1 rounded-full bg-yellow-strong"
      />
      {children}
    </div>
  );
}
