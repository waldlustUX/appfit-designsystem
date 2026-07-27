import React from "react";

/**
 * Tooltip — small white callout bubble with a directional arrow.
 * `direction` names the side the arrow points FROM the bubble toward the anchor.
 */
export function Tooltip({ children, direction = "bottom", style = {}, ...rest }) {
  const arrow = 8;
  const bubble = (
    <div style={{
      borderRadius: "calc(var(--radius-xs) * 1px)", background: "var(--surface-background-pure)",
      padding: "8px 16px", boxShadow: "0 4px 4px 0 rgba(0,0,0,0.25)",
      fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 14, lineHeight: 1.4,
      color: "var(--text-primary)", whiteSpace: "nowrap",
    }}>{children}</div>
  );
  const tri = {
    top: { borderLeft: `${arrow}px solid transparent`, borderRight: `${arrow}px solid transparent`, borderBottom: `${arrow}px solid var(--surface-background-pure)` },
    bottom: { borderLeft: `${arrow}px solid transparent`, borderRight: `${arrow}px solid transparent`, borderTop: `${arrow}px solid var(--surface-background-pure)` },
    left: { borderTop: `${arrow}px solid transparent`, borderBottom: `${arrow}px solid transparent`, borderRight: `${arrow}px solid var(--surface-background-pure)` },
    right: { borderTop: `${arrow}px solid transparent`, borderBottom: `${arrow}px solid transparent`, borderLeft: `${arrow}px solid var(--surface-background-pure)` },
  }[direction];
  const flexDir = direction === "top" ? "column" : direction === "bottom" ? "column-reverse" : direction === "left" ? "row" : "row-reverse";
  const align = direction === "top" || direction === "bottom" ? "center" : "center";
  return (
    <div style={{ display: "inline-flex", flexDirection: flexDir, alignItems: align, filter: "drop-shadow(0 4px 4px rgba(0,0,0,0.05))", ...style }} {...rest}>
      {bubble}
      <span style={{ width: 0, height: 0, ...tri }} />
    </div>
  );
}
export default Tooltip;
