export function clsx(
  ...args: Array<string | number | null | false | undefined>
): string {
  return args.filter(Boolean).join(" ");
}
