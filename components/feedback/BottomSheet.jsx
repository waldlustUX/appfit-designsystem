import React from "react";
import { Icon } from "../../assets/icons/Icon.jsx";

/**
 * BottomSheet — bottom-anchored drawer. Rounded top (radius-12), pure surface,
 * 63px header (18px bold title + close), scrollable body, optional footer.
 */
export function BottomSheet({ open = true, title, children, footer, onDismiss, dim = true, style = {}, ...rest }) {
  if (!open) return null;
  const sheet = (
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        width: "100%", maxWidth: 480, background: "var(--surface-background-pure)",
        borderRadius: "12px 12px 0 0", overflow: "hidden", boxShadow: "0 -4px 24px rgba(0,0,0,0.12)",
        ...style,
      }}
      {...rest}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 63, padding: "0 16px", borderBottom: "1px solid var(--border-default)" }}>
        <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 18, color: "var(--text-primary)" }}>{title}</span>
        <button type="button" aria-label="close" onClick={onDismiss} style={{ border: "none", background: "none", padding: 0, cursor: "pointer", color: "var(--icon-default)", lineHeight: 0 }}>
          <Icon name="X16" size={24} />
        </button>
      </div>
      <div style={{ padding: 16, maxHeight: "60vh", overflowY: "auto" }}>{children}</div>
      {footer && <div style={{ padding: 16, borderTop: "1px solid var(--border-default)" }}>{footer}</div>}
    </div>
  );
  if (!dim) return sheet;
  return (
    <div onClick={onDismiss} style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "flex-end", justifyContent: "center", background: "var(--surface-background-dim)" }}>
      {sheet}
    </div>
  );
}
export default BottomSheet;
