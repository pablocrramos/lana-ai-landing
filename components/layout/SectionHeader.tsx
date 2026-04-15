import { type ReactNode } from "react";
import { clsx } from "@/lib/clsx";
import { Eyebrow } from "@/components/ui/Eyebrow";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
}: Props) {
  return (
    <div
      className={clsx(
        "flex flex-col gap-6",
        align === "center" && "items-center text-center",
      )}
    >
      <Eyebrow>{eyebrow}</Eyebrow>

      <h2
        className={clsx(
          "font-display font-normal text-ink-0",
          "text-[length:var(--text-h2)] lg:text-[length:var(--text-h2-lg)]",
          "leading-[var(--leading-display)] tracking-[var(--tracking-tight)]",
          "max-w-3xl",
          align === "center" && "mx-auto",
        )}
      >
        {title}
      </h2>

      {lead && (
        <p
          className={clsx(
            "max-w-2xl",
            "text-[length:var(--text-body-lg)] leading-[var(--leading-body)] text-ink-2",
            align === "center" && "mx-auto",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
