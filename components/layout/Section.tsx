import { type ReactNode } from "react";
import { clsx } from "@/lib/clsx";

type Props = {
  id?: string;
  children: ReactNode;
  bordered?: boolean;
  size?: "default" | "lg";
  className?: string;
};

export function Section({
  id,
  children,
  bordered = true,
  size = "default",
  className,
}: Props) {
  return (
    <section
      id={id}
      className={clsx(
        "relative",
        bordered && "border-t border-ink-4/60",
        size === "lg"
          ? "py-[var(--space-section-y)] lg:py-[var(--space-section-y-lg)]"
          : "py-[var(--space-section-y)] lg:py-[var(--space-section-y-lg)]",
        className,
      )}
    >
      {children}
    </section>
  );
}
