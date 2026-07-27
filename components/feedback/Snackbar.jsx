import React from "react";

/**
 * Snackbar — dark transient message with an optional trailing action.
 */
export function Snackbar({ children, action, onAction, style = {}, ...rest }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 12, minWidth: 280, maxWidth: 480,
      padding: "12px 16px", borderRadius: "calc(var(--radius-s) * 1px)",
      background: "var(--color-gray-warm-009)", boxShadow: "0 2px 16px rgba(0,0,0,0.24)", ...style,
    }} {...rest}>
      <span style={{ flexGrow: 1, fontFamily: "var(--font-sans)", fontSize: 14, lineHeight: 1.4, color: "var(--color-gray-warm-000)" }}>{children}</span>
      {action && (
        <button type="button" onClick={onAction} style={{ border: "none", background: "none", padding: 0, cursor: "pointer", fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 700, color: "var(--color-core-primary-002)" }}>{action}</button>
      )}
    </div>
  );
}
export default Snackbar;
