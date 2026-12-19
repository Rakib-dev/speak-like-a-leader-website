import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Button: one component for every call to action.
 *
 * - Pass `href` and it renders a link (internal pages use Next.js <Link> for instant navigation;
 *   external, mailto: and WhatsApp links open safely).
 * - Leave out `href` and it renders a real <button> (for forms).
 *
 * Variants
 *   primary      navy fill: main action on light backgrounds
 *   gold         gold fill: main action on navy/teal backgrounds
 *   outline      navy outline: secondary action on light backgrounds
 *   outline-light ivory outline: secondary action on dark backgrounds
 *   link         text with arrow: tertiary action
 */
type Variant = "primary" | "gold" | "outline" | "outline-light" | "link";
type Size = "sm" | "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 font-display font-semibold tracking-[-0.005em] " +
  "transition-[background-color,color,border-color,box-shadow,transform] duration-200 ease-out-soft " +
  "disabled:pointer-events-none disabled:opacity-50 text-center leading-tight";

const variants: Record<Variant, string> = {
  primary:
    "rounded-xs bg-navy text-ivory hover:bg-teal active:translate-y-px shadow-[0_1px_0_rgb(0_0_0/0.04)]",
  gold: "rounded-xs bg-gold text-navy hover:bg-gold-soft active:translate-y-px",
  outline:
    "rounded-xs border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-ivory",
  "outline-light":
    "rounded-xs border border-ivory/35 text-ivory hover:border-ivory hover:bg-ivory hover:text-navy",
  link: "py-1.5 text-current underline-offset-[6px] decoration-gold hover:underline",
};

const sizes: Record<Size, string> = {
  // min-height (not fixed height) so long labels can wrap onto two lines on narrow phones
  sm: "min-h-10 px-4 py-2 text-sm",
  md: "min-h-12 px-6 py-2.5 text-[0.95rem]",
  lg: "min-h-14 px-7 py-3 text-base sm:px-8",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  /** Show a trailing arrow that nudges right on hover. */
  arrow?: boolean;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = CommonProps & { href: string } & Omit<
    ComponentPropsWithoutRef<"a">,
    "href" | "className" | "children"
  >;
type NativeButtonProps = CommonProps & { href?: undefined } & Omit<
    ComponentPropsWithoutRef<"button">,
    "className" | "children"
  >;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

function isExternal(href: string) {
  return /^(https?:|mailto:|tel:)/.test(href);
}

export function Button({
  variant = "primary",
  size = "md",
  arrow,
  icon,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], variant !== "link" && sizes[size], className);
  const content = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
          strokeWidth={1.75}
        />
      )}
    </>
  );

  if (rest.href !== undefined) {
    const { href, ...anchorProps } = rest as Omit<LinkButtonProps, keyof CommonProps>;
    if (isExternal(href)) {
      const opensNewTab = href.startsWith("http");
      return (
        <a
          href={href}
          className={classes}
          {...(opensNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...anchorProps}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const buttonProps = rest as Omit<NativeButtonProps, keyof CommonProps | "href">;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
