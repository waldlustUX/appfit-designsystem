import React from "react";
import { Icon } from "../../assets/icons/Icon.jsx";

/**
 * Selectbox — dropdown trigger. Radius-8, 1px default border, chevron on the right.
 * `placeholder` state shows muted text; `active` shows the chosen value.
 */
export function Selectbox({ value, placeholder = "선택하세요", disabled = false, onClick, style = {}, ...rest }) {
  const isPlaceholder = value == null || value === "";
  return (
    <button
      type="button"
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "calc(var(--spacing-m) * 1px)",
        width: "100%",
        padding: "calc(var(--spacing-m) * 1px)",
        borderRadius: "calc(var(--radius-s) * 1px)",
        background: "var(--surface-background-pure)",
        boxShadow: "inset 0 0 0 1px var(--border-default)",
        cursor: disabled ? "default" : "pointer",
        boxSizing: "border-box",
        textAlign: "left",
        ...style,
      }}
      {...rest}
    >
      <span style={{
        flexGrow: 1,
        fontFamily: "var(--font-sans)",
        fontSize: 14,
        fontWeight: 400,
        lineHeight: 1.4,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        color: isPlaceholder ? "var(--text-unselected)" : "var(--text-secondary)",
      }}>{isPlaceholder ? placeholder : value}</span>
      <Icon name="ArrowDown16" size={16} style={{ color: "var(--icon-default)", flexShrink: 0 }} />
    </button>
  );
}
export default Selectbox;
