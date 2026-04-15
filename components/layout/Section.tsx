import { type ReactNode } from "react";
import { clsx } from "@/lib/clsx";

type Props = {
  id?: string;
  children: ReactNode;
  bordered?: boolean;
  className?: string;
};

export function Section({
  id,
  children,
  bordered = true,
  className,
}: Props) {
  return (
    <section
      id={id}
      className={clsx(
        "relative",
        bordered && "border-t border-line",
        "py-[var(--space-section-y)] lg:py-[var(--space-section-y-lg)]",
        className,
      )}
    >
      {children}
    </section>
  );
}
