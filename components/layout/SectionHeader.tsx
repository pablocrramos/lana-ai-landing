import { type ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
};

export function SectionHeader({ eyebrow, title, lead }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4 font-mono text-[length:var(--text-eyebrow)] uppercase text-chalk-2 tracking-[var(--tracking-eyebrow)]">
        <span className="text-lime">{eyebrow.split(" ")[0]}</span>
        <span className="h-px flex-1 max-w-16 bg-ink-4" aria-hidden />
        <span>{eyebrow.split(" ").slice(1).join(" ")}</span>
      </div>

      <h2 className="font-display text-[length:var(--text-h2)] lg:text-[length:var(--text-h2-lg)] leading-[var(--leading-display)] tracking-[var(--tracking-tighter)] text-chalk-0 max-w-3xl">
        {title}
      </h2>

      {lead && (
        <p className="max-w-2xl text-[length:var(--text-body-lg)] leading-[var(--leading-body)] text-chalk-2">
          {lead}
        </p>
      )}
    </div>
  );
}
