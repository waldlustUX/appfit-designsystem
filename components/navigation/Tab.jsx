import React from "react";

/**
 * Tab — segmented navigation. `line` underlines the active tab; `solid` is a pill group on a base tray.
 */
export function Tab({ items = [], value = 0, onChange, variant = "line", style = {}, ...rest }) {
  if (variant === "solid") {
    return (
      <div style={{ display: "flex", gap: "calc(var(--spacing-s) * 1px)", padding: "8px 16px", background: "var(--surface-background-base)", ...style }} {...rest}>
        {items.map((label, i) => {
          const active = i === value;
          return (
            <button key={i} type="button" onClick={() => onChange && onChange(i)} style={{
              flex: 1, height: 34, border: "none", borderRadius: 1000, cursor: "pointer",
              background: active ? "var(--surface-background-pure)" : "transparent",
              boxShadow: active ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
              fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: active ? 700 : 400,
              color: active ? "var(--text-primary)" : "var(--text-secondary)",
              transition: "background 120ms ease",
            }}>{label}</button>
          );
        })}
      </div>
    );
  }
  return (
    <div style={{ display: "flex", borderBottom: "1px solid var(--border-default)", ...style }} {...rest}>
      {items.map((label, i) => {
        const active = i === value;
        return (
          <button key={i} type="button" onClick={() => onChange && onChange(i)} style={{
            flex: 1, height: 44, border: "none", background: "none", cursor: "pointer",
            borderBottom: `2px solid ${active ? "var(--text-primary)" : "transparent"}`,
            marginBottom: -1,
            fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: active ? 700 : 400,
            color: active ? "var(--text-primary)" : "var(--text-unselected)",
            transition: "color 120ms ease",
          }}>{label}</button>
        );
      })}
    </div>
  );
}
export default Tab;
