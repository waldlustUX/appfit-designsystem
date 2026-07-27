import React from "react";

/**
 * SquareBadge — flat rectangular label (no radius), 24px tall, white 12px medium text.
 * Used to tag product cards ("BEST", "NEW", "품절").
 */
export function SquareBadge({ children, color = "brown", style = {}, ...rest }) {
  const bg = {
    black: "var(--color-gray-warm-007)",
    brown: "var(--color-core-primary-002)",
    grey: "var(--surface-background-floating)",
  }[color] || "var(--color-core-primary-002)";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      height: 24, padding: "0 16px", boxSizing: "border-box", background: bg,
      fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12, lineHeight: 1.4,
      color: "var(--text-reverse)", whiteSpace: "nowrap", ...style,
    }} {...rest}>{children}</span>
  );
}
export default SquareBadge;
