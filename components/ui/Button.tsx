import { type ReactNode, type AnchorHTMLAttributes, type ButtonHTMLAttributes } from "react";
import { clsx } from "@/lib/clsx";

type Variant = "primary" | "accent" | "ghost";
type Size = "sm" | "md";

const base = clsx(
  "inline-flex items-center justify-center gap-2.5",
  "rounded-[var(--radius-pill)]",
  "font-sans font-medium uppercase",
  "text-[length:var(--text-micro)] tracking-[var(--tracking-button)]",
  "transition-colors duration-[var(--duration-fast)]",
  "active:scale-[0.98]",
  "focus-visible:outline-2 focus-visible:outline-offset-3",
);

const variants: Record<Variant, string> = {
  primary: "bg-ink-0 text-surface-0 hover:bg-yellow hover:text-ink-0",
  accent: "bg-yellow text-ink-0 hover:bg-yellow-soft",
  ghost: "bg-surface-1 text-ink-1 border border-line hover:bg-surface-2",
};

const sizes: Record<Size, string> = {
  sm: "px-[var(--btn-px-sm)] py-[var(--btn-py-sm)]",
  md: "px-[var(--btn-px)] py-[var(--btn-py)]",
};

const dotClass: Record<Variant, string> = {
  primary: "bg-yellow",
  accent: "bg-ink-0",
  ghost: "bg-ink-1",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  withDot?: boolean;
  className?: string;
};

type AnchorProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type NativeButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export function Button(props: AnchorProps | NativeButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    withDot = true,
    className,
    ...rest
  } = props;

  const classes = clsx(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {withDot && (
        <span
          aria-hidden
          className={clsx("h-1.5 w-1.5 rounded-full", dotClass[variant])}
        />
      )}
      <span>{children}</span>
    </>
  );

  if ("href" in props && props.href !== undefined) {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
