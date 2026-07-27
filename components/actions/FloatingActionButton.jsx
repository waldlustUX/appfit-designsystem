import React from "react";
import { Icon } from "../../assets/icons/Icon.jsx";

/**
 * FloatingActionButton — square floating action, radius-12, on a pure surface.
 * lg 48px (no shadow), sm 40px (soft drop shadow).
 */
export function FloatingActionButton({ icon = "Plus24", size = "lg", onClick, style = {}, ...rest }) {
  const dim = size === "sm" ? 40 : 48;
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: dim,
        height: dim,
        border: "none",
        borderRadius: "calc(var(--radius-m-2) * 1px)",
        background: "var(--surface-background-pure)",
        boxShadow: size === "sm" ? "0 0 4px 0 rgba(0,0,0,0.14)" : "none",
        color: "var(--icon-default)",
        cursor: "pointer",
        boxSizing: "border-box",
        ...style,
      }}
      {...rest}
    >
      {typeof icon === "string" ? <Icon name={icon} size={24} /> : icon}
    </button>
  );
}
export default FloatingActionButton;
