import React from "react";

/**
 * Badge — small tinted status pill. Radius-4, ~18px tall, 10px medium label.
 * Soft-tint background with a matching semantic text colour.
 */
export function Badge({ children, color = "gray", style = {}, ...rest }) {
  const map = {
    gray: { background: "var(--surface-background-raised)", color: "var(--text-secondary)" },
    red: { background: "var(--surface-background-error)", color: "var(--text-error)" },
    blue: { background: "var(--surface-background-notice)", color: "var(--text-notice)" },
    green: { background: "rgb(251,255,247)", color: "var(--text-success)" },
  };
  const c = map[color] || map.gray;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      height: 18, padding: "0 8px", boxSizing: "border-box",
      borderRadius: "calc(var(--radius-xs) * 1px)",
      fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 10, lineHeight: 1.4, whiteSpace: "nowrap",
      ...c, ...style,
    }} {...rest}>{children}</span>
  );
}
export default Badge;
