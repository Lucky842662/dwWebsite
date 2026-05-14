import Link from "next/link";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "tertiary";

const base =
  "inline-flex items-center justify-center font-body min-h-[44px] transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper select-none";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-paper h-12 px-7 font-medium hover:bg-accent",
  secondary:
    "border border-ink text-ink h-12 px-7 font-medium hover:bg-ink hover:text-paper",
  tertiary:
    "text-ink underline underline-offset-4 hover:text-accent group/btn px-0",
};

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsLink = CommonProps & { href: string } & Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
>;
type ButtonAsButton = CommonProps & { href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>;

export type ButtonProps = ButtonAsLink | ButtonAsButton;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button({ variant = "primary", className, children, ...rest }, ref) {
    const classes = cn(base, variants[variant], className);

    const inner =
      variant === "tertiary" ? (
        <>
          <span>{children}</span>
          <span
            aria-hidden
            className="ml-1 inline-block transition-transform duration-200 ease-out group-hover/btn:translate-x-1"
          >
            →
          </span>
        </>
      ) : (
        children
      );

    if ("href" in rest && rest.href) {
      const { href, ...anchorRest } = rest as ButtonAsLink;
      return (
        <Link
          href={href}
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={classes}
          {...anchorRest}
        >
          {inner}
        </Link>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        {...(rest as ButtonAsButton)}
      >
        {inner}
      </button>
    );
  },
);
