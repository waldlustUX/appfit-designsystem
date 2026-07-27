import React from "react";
import { Icon } from "../../assets/icons/Icon.jsx";

/**
 * ListRow — tappable settings / navigation row. Optional leading node, title,
 * trailing value text, and a chevron.
 */
export function ListRow({ leading, title, value, chevron = true, onClick, style = {}, ...rest }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: "flex", alignItems: "center", gap: 8, width: "100%", minHeight: 52,
        padding: "8px 16px", boxSizing: "border-box", border: "none", background: "none",
        cursor: onClick ? "pointer" : "default", textAlign: "left", ...style,
      }}
      {...rest}
    >
      {leading}
      <span style={{ flexGrow: 1, fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 16, color: "var(--text-primary)" }}>{title}</span>
      {value != null && <span style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "var(--text-third)" }}>{value}</span>}
      {chevron && <Icon name="ArrowRight16" size={16} style={{ color: "var(--icon-unselected)", flexShrink: 0 }} />}
    </button>
  );
}
export default ListRow;
