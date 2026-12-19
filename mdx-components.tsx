import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

/**
 * How Markdown elements in resource articles are rendered.
 * Styling comes from the `.prose` class in globals.css; internal links use Next.js <Link>.
 */
const components: MDXComponents = {
  a: ({ href = "", ...props }: ComponentPropsWithoutRef<"a">) =>
    href.startsWith("/") ? (
      <Link href={href} {...props} />
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
    ),
};

// Wrap tables so they can scroll sideways on small screens.
components.table = (props: ComponentPropsWithoutRef<"table">) => (
  <div className="table-scroll">
    <table {...props} />
  </div>
);

// Checklist items ("- [ ] …") come with a checkbox that can't be ticked. Draw a plain box instead,
// hidden from screen readers, so they aren't announced as unlabelled, disabled form fields.
components.input = (props: ComponentPropsWithoutRef<"input">) =>
  props.type === "checkbox" ? <span aria-hidden className="task-box" /> : <input {...props} />;

export function useMDXComponents(): MDXComponents {
  return components;
}
