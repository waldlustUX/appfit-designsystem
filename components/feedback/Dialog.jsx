import React from "react";

/**
 * Dialog — centred confirmation modal over a dim backdrop. Radius-12 card,
 * 18px bold title, 14px body, and a right-aligned action row.
 */
export function Dialog({ open = true, title, children, actions, onDismiss, style = {}, ...rest }) {
  if (!open) return null;
  return (
    <div
      onClick={onDismiss}
      style={{
        position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center",
        padding: 24, background: "var(--surface-background-dim)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%", maxWidth: 298, background: "var(--surface-background-pure)",
          borderRadius: 12, overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
          ...style,
        }}
        {...rest}
      >
        <div style={{ padding: "24px 20px 20px", display: "flex", flexDirection: "column", gap: 8 }}>
          {title && <h3 style={{ margin: 0, fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 18, lineHeight: 1.4, color: "var(--text-primary)" }}>{title}</h3>}
          {children && <div style={{ fontFamily: "var(--font-sans)", fontSize: 14, lineHeight: 1.5, color: "var(--text-secondary)" }}>{children}</div>}
        </div>
        {actions && <div style={{ display: "flex", gap: 8, padding: "0 16px 16px", justifyContent: "flex-end" }}>{actions}</div>}
      </div>
    </div>
  );
}
export default Dialog;
