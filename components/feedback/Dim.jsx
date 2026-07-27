import React from "react";

/**
 * Dim — full-viewport scrim (50% black) used behind modals and sheets.
 */
export function Dim({ open = true, onClick, children, style = {}, ...rest }) {
  if (!open) return null;
  return (
    <div onClick={onClick} style={{ position: "fixed", inset: 0, zIndex: 900, background: "var(--surface-background-dim)", ...style }} {...rest}>{children}</div>
  );
}
export default Dim;
