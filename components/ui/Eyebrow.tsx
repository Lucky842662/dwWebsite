import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-mono text-caption uppercase text-ink/70",
        className,
      )}
    >
      {children}
    </span>
  );
}
