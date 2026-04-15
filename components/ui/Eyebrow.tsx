import { type ReactNode } from "react";
import { clsx } from "@/lib/clsx";

type Props = {
  children: ReactNode;
  className?: string;
};

export function Eyebrow({ children, className }: Props) {
  return (
    <div
      className={clsx(
        "inline-flex items-center gap-2",
        "font-sans font-medium",
        "text-[length:var(--text-micro)] uppercase tracking-[var(--tracking-eyebrow)]",
        "text-ink-2",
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
