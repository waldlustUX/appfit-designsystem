import React from "react";
import { Icon } from "../../assets/icons/Icon.jsx";

/**
 * Header — mobile app top bar. Left back chevron, centred 18px bold title, right action icons.
 */
export function Header({ title, onBack, actions, showBack = true, border = true, style = {}, ...rest }) {
  return (
    <header style={{
      display: "flex", alignItems: "center", height: 56, padding: "0 8px", width: "100%", boxSizing: "border-box",
      background: "var(--surface-background-pure)",
      borderBottom: border ? "1px solid var(--border-default)" : "none", ...style,
    }} {...rest}>
      <div style={{ width: 88, display: "flex", alignItems: "center" }}>
        {showBack && (
          <button type="button" aria-label="back" onClick={onBack} style={{ border: "none", background: "none", padding: 8, cursor: "pointer", color: "var(--icon-default)", lineHeight: 0 }}>
            <Icon name="ArrowLeft24" size={24} />
          </button>
        )}
      </div>
      <h1 style={{ flexGrow: 1, margin: 0, textAlign: "center", fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 18, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{title}</h1>
      <div style={{ width: 88, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 4, color: "var(--icon-default)" }}>{actions}</div>
    </header>
  );
}
export default Header;
