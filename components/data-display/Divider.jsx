import React from "react";

/**
 * Divider — section / line separator.
 * `block`: 8px filled band (var(--surface-background-base)) between major sections.
 * `line`: 1px hairline (var(--surface-background-raised)) between list rows.
 */
export function Divider({ variant = "line", style = {}, ...rest }) {
  if (variant === "block") {
    return (
      <div style={{
        width: "100%",
        height: 8,
        background: "var(--surface-background-base)",
        borderTop: "1px solid var(--border-default)",
        borderBottom: "1px solid var(--border-default)",
        boxSizing: "border-box",
        ...style,
      }} {...rest} />
    );
  }
  return (
    <div style={{ width: "100%", height: 1, background: "var(--surface-background-raised)", ...style }} {...rest} />
  );
}
export default Divider;
