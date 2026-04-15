"use client";

import { useState } from "react";
import { clsx } from "@/lib/clsx";
import { buildWaitlistMailto } from "@/lib/constants";

type Variant = "on-page" | "on-surface";

type Props = {
  variant?: Variant;
  buttonLabel?: string;
  placeholder?: string;
  className?: string;
};

export function WaitlistForm({
  variant = "on-page",
  buttonLabel = "Quiero acceso anticipado",
  placeholder = "tu@correo.com",
  className,
}: Props) {
  const [email, setEmail] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = buildWaitlistMailto(email || undefined);
  };

  const inputBg = variant === "on-surface" ? "bg-ink-1" : "bg-ink-2";

  return (
    <form
      onSubmit={onSubmit}
      className={clsx(
        "flex flex-col sm:flex-row gap-[var(--space-stack-sm)]",
        className,
      )}
    >
      <label htmlFor={`waitlist-${variant}`} className="sr-only">
        Correo electrónico
      </label>
      <input
        id={`waitlist-${variant}`}
        type="email"
        required
        placeholder={placeholder}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={clsx(
          "flex-1 rounded-[var(--radius-md)] border border-ink-4",
          inputBg,
          "px-4 py-3 text-chalk-0 placeholder:text-chalk-3",
          "transition-colors duration-[var(--duration-fast)]",
          "hover:border-ink-5 focus:outline-none focus:border-lime",
        )}
      />
      <button
        type="submit"
        className={clsx(
          "group relative inline-flex items-center justify-center gap-2",
          "rounded-[var(--radius-md)] bg-lime text-ink-0",
          "px-6 py-3 font-medium tracking-[var(--tracking-tight)]",
          "transition-transform duration-[var(--duration-fast)]",
          "hover:-translate-y-[1px] active:translate-y-0",
          "shadow-[0_0_0_0_var(--color-lime-edge)] hover:shadow-[0_10px_32px_-12px_var(--color-lime-edge)]",
        )}
      >
        {buttonLabel}
        <span
          aria-hidden
          className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5"
        >
          →
        </span>
      </button>
    </form>
  );
}
