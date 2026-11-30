import { isPlaceholder } from "./data";

/** Renders a data.ts value, highlighting it if it is still a [PLACEHOLDER]. */
export function PlaceholderText({ value }: { value: string }) {
  if (!isPlaceholder(value)) return <>{value}</>;
  return <span className="a1z-placeholder" title="Placeholder: needs real content from the owner">{value}</span>;
}

/** A link that falls back to plain placeholder text when its href is still a [PLACEHOLDER]. */
export function MaybeLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  if (isPlaceholder(href)) {
    return <span className={className}>{children} <span className="a1z-placeholder">{href}</span></span>;
  }
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>;
}
