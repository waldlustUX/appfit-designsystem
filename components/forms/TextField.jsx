import React from "react";
import { Icon } from "../../assets/icons/Icon.jsx";

/**
 * TextField — labelled single-line input. Height 40, radius 8, filled base surface.
 * States drive the border: default / error / disabled. Optional title + help text.
 */
export function TextField({
  value, defaultValue, onChange, placeholder = "입력하세요", title, helpText,
  state = "default", disabled = false, clearable = false, onClear, style = {}, inputStyle = {}, ...rest
}) {
  const isDisabled = disabled || state === "disabled";
  const border = {
    default: "var(--border-default)",
    active: "var(--border-accent)",
    error: "var(--border-error)",
    disabled: "var(--border-disabled)",
  }[isDisabled ? "disabled" : state] || "var(--border-default)";
  const helpColor = state === "error" ? "var(--text-error)" : "var(--text-third)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "calc(var(--spacing-xs) * 1px)", width: "100%", ...style }}>
      {title && <span style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 16, color: "var(--text-secondary)" }}>{title}</span>}
      <div style={{
        display: "flex", alignItems: "center", gap: 8, height: 40,
        padding: "8px 16px", boxSizing: "border-box",
        borderRadius: "calc(var(--radius-s) * 1px)",
        background: isDisabled ? "var(--surface-button-disabled)" : "var(--surface-background-base)",
        boxShadow: `inset 0 0 0 1px ${border}`,
      }}>
        <input
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          placeholder={placeholder}
          disabled={isDisabled}
          style={{
            flexGrow: 1, minWidth: 0, border: "none", outline: "none", background: "transparent",
            fontFamily: "var(--font-sans)", fontSize: 14, lineHeight: 1.4,
            color: "var(--text-primary)", ...inputStyle,
          }}
          {...rest}
        />
        {clearable && value && !isDisabled && (
          <button type="button" aria-label="clear" onClick={onClear} style={{ border: "none", background: "none", padding: 0, cursor: "pointer", color: "var(--icon-default)", lineHeight: 0 }}>
            <Icon name="Delete16" size={16} />
          </button>
        )}
      </div>
      {helpText && <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, lineHeight: 1.4, color: helpColor }}>{helpText}</span>}
    </div>
  );
}
export default TextField;
