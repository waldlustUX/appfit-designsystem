import React from "react";

/**
 * Chip — selectable filter pill. Unselected: hairline outline. Selected: soft accent fill + accent text.
 */
export function Chip({ children, selected = false, disabled = false, onClick, style = {}, ...rest }) {
  return (
    <button
      type="button"
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 4,
        height: 34, padding: "0 14px", boxSizing: "border-box",
        borderRadius: 1000, border: "none", cursor: disabled ? "default" : "pointer",
        fontFamily: "var(--font-sans)", fontWeight: selected ? 600 : 400, fontSize: 14, lineHeight: 1.4, whiteSpace: "nowrap",
        background: selected ? "var(--surface-button-secondary)" : "var(--surface-background-pure)",
        boxShadow: selected ? "inset 0 0 0 1px var(--color-core-primary-002)" : "inset 0 0 0 1px var(--border-default)",
        color: selected ? "var(--text-accent-1)" : "var(--text-secondary)",
        opacity: disabled ? 0.4 : 1,
        transition: "background 120ms ease, color 120ms ease",
        ...style,
      }}
      {...rest}
    >{children}</button>
  );
}
export default Chip;
