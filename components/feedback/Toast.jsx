import React from "react";
import { Icon } from "../../assets/icons/Icon.jsx";

/**
 * Toast — transient status message. Filled base surface, drop shadow, 16px leading icon
 * (success / error / notice) + 14px medium message.
 */
export function Toast({ children, state = "success", style = {}, ...rest }) {
  const icon = { success: "Sucess16", error: "Error16", notice: "Notice16" }[state] || "Sucess16";
  const iconColor = { success: "var(--icon-success)", error: "var(--icon-error)", notice: "var(--icon-notice)" }[state];
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: "calc(var(--spacing-s) * 1px)",
      minWidth: 240, height: 40, padding: "0 12px", boxSizing: "border-box",
      borderRadius: "calc(var(--radius-s) * 1px)", background: "var(--surface-background-base)",
      boxShadow: "0 2px 16px 0 rgba(0,0,0,0.14)", ...style,
    }} {...rest}>
      <Icon name={icon} size={16} style={{ color: iconColor, flexShrink: 0 }} />
      <span style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 14, lineHeight: "20px", color: "var(--text-secondary)" }}>{children}</span>
    </div>
  );
}
export default Toast;
