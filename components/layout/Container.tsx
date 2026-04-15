import { type ReactNode } from "react";
import { clsx } from "@/lib/clsx";

type Props = {
  children: ReactNode;
  prose?: boolean;
  className?: string;
};

export function Container({ children, prose, className }: Props) {
  return (
    <div
      className={clsx(
        "mx-auto px-[var(--space-page-x)] lg:px-[var(--space-page-x-lg)]",
        prose ? "max-w-prose" : "max-w-content",
        className,
      )}
    >
      {children}
    </div>
  );
}
