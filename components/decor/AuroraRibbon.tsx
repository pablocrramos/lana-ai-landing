import { clsx } from "@/lib/clsx";

type Props = {
  className?: string;
};

export function AuroraRibbon({ className }: Props) {
  return (
    <div
      className={clsx(
        "aurora h-[220px] sm:h-[300px] lg:h-[400px]",
        className,
      )}
      aria-hidden
    >
      <div className="aurora__blob aurora__blob--a" />
      <div className="aurora__blob aurora__blob--b" />
      <div className="aurora__blob aurora__blob--c" />
      <div className="aurora__blob aurora__blob--d" />
      <div className="aurora__blob aurora__blob--e" />
    </div>
  );
}
