import { cn } from "@/lib/utils";

type Tag = "h1" | "h2" | "h3";

const sizeMap: Record<Tag, string> = {
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
};

export function SectionHeading({
  as = "h2",
  weight = "display",
  children,
  className,
}: {
  as?: Tag;
  weight?: "display" | "body";
  children: React.ReactNode;
  className?: string;
}) {
  const Component = as;
  return (
    <Component
      className={cn(
        weight === "display" ? "font-display font-normal" : "font-body font-semibold",
        sizeMap[as],
        "text-ink text-balance",
        className,
      )}
    >
      {children}
    </Component>
  );
}
