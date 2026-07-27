import React from "react";
import { Icon } from "../../assets/icons/Icon.jsx";

/**
 * SearchField — search input. Height 40, radius 8, leading magnifier, trailing clear when filled.
 */
export function SearchField({ value, defaultValue, onChange, onClear, placeholder = "검색어를 입력하세요", disabled = false, style = {}, ...rest }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 8, height: 40, width: "100%",
      padding: "8px 16px", boxSizing: "border-box",
      borderRadius: "calc(var(--radius-s) * 1px)",
      background: disabled ? "var(--surface-button-disabled)" : "var(--surface-background-base)",
      boxShadow: `inset 0 0 0 1px ${disabled ? "var(--border-disabled)" : "var(--border-default)"}`,
      ...style,
    }}>
      <Icon name="Search24" size={20} style={{ color: "var(--icon-default)", flexShrink: 0 }} />
      <input
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        style={{
          flexGrow: 1, minWidth: 0, border: "none", outline: "none", background: "transparent",
          fontFamily: "var(--font-sans)", fontSize: 14, lineHeight: 1.4, color: "var(--text-primary)",
        }}
        {...rest}
      />
      {value && !disabled && (
        <button type="button" aria-label="clear" onClick={onClear} style={{ border: "none", background: "none", padding: 0, cursor: "pointer", color: "var(--icon-default)", lineHeight: 0 }}>
          <Icon name="Delete16" size={16} />
        </button>
      )}
    </div>
  );
}
export default SearchField;
