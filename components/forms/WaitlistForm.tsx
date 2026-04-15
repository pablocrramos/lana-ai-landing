"use client";

import { useState } from "react";
import { clsx } from "@/lib/clsx";
import { buildWaitlistMailto } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

type Props = {
  buttonLabel?: string;
  placeholder?: string;
  className?: string;
  formId?: string;
};

export function WaitlistForm({
  buttonLabel = "Quiero acceso anticipado",
  placeholder = "tu@correo.com",
  className,
  formId = "waitlist",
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
          "bg-surface-0 border border-line",
          "px-5 py-3 rounded-[var(--radius-pill)]",
          "text-ink-0 placeholder:text-ink-3",
          "font-sans text-[length:var(--text-body-sm)]",
          "transition-colors duration-[var(--duration-fast)]",
          "focus:outline-none focus:border-line-strong",
        )}
      />
      <Button type="submit" variant="primary">
        {buttonLabel}
      </Button>
    </form>
  );
}
