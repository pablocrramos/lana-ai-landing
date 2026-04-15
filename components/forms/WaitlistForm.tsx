"use client";

import { useState } from "react";
import { clsx } from "@/lib/clsx";
import { buildWaitlistMailto } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

type Tone = "light" | "dark";

type Props = {
  buttonLabel?: string;
  placeholder?: string;
  className?: string;
  formId?: string;
  tone?: Tone;
};

export function WaitlistForm({
  buttonLabel = "Quiero acceso anticipado",
  placeholder = "tu@correo.com",
  className,
  formId = "waitlist",
  tone = "light",
}: Props) {
  const [email, setEmail] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = buildWaitlistMailto(email || undefined);
  };

  return (
    <form
      onSubmit={onSubmit}
      className={clsx("flex flex-col sm:flex-row gap-3", className)}
    >
      <label htmlFor={formId} className="sr-only">
        Correo electrónico
      </label>
      <input
        id={formId}
        type="email"
        required
        placeholder={placeholder}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={clsx(
          "flex-1 min-w-0",
          "px-5 py-3 rounded-[var(--radius-pill)]",
          "font-sans text-[length:var(--text-body-sm)]",
          "transition-colors duration-[var(--duration-fast)]",
          "focus:outline-none",
          tone === "dark"
            ? "bg-transparent border border-white/15 text-surface-0 placeholder:text-ink-4 focus:border-yellow"
            : "bg-surface-0 border border-line text-ink-0 placeholder:text-ink-3 focus:border-line-strong",
        )}
      />
      <Button type="submit" variant={tone === "dark" ? "accent" : "primary"}>
        {buttonLabel}
      </Button>
    </form>
  );
}
