import React from "react";

/**
 * TextArea — multi-line input. Same surface/border language as TextField, top-aligned.
 * Optional title, help text and character counter.
 */
export function TextArea({
  value, defaultValue, onChange, placeholder = "입력하세요", title, helpText,
  state = "default", disabled = false, rows = 4, maxLength, showCount = false, style = {}, ...rest
}) {
  const isDisabled = disabled || state === "disabled";
  const border = {
    default: "var(--border-default)",
    active: "var(--border-accent)",
    error: "var(--border-error)",
    disabled: "var(--border-disabled)",
  }[isDisabled ? "disabled" : state] || "var(--border-default)";
  const len = (value ?? "").length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "calc(var(--spacing-xs) * 1px)", width: "100%", ...style }}>
      {title && <span style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 16, color: "var(--text-secondary)" }}>{title}</span>}
      <div style={{
        padding: "12px 16px", boxSizing: "border-box",
        borderRadius: "calc(var(--radius-s) * 1px)",
        background: isDisabled ? "var(--surface-button-disabled)" : "var(--surface-background-base)",
        boxShadow: `inset 0 0 0 1px ${border}`,
      }}>
        <textarea
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          placeholder={placeholder}
          disabled={isDisabled}
          rows={rows}
          maxLength={maxLength}
          style={{
            width: "100%", border: "none", outline: "none", background: "transparent", resize: "vertical",
            fontFamily: "var(--font-sans)", fontSize: 14, lineHeight: 1.5, color: "var(--text-primary)",
          }}
          {...rest}
        />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
        {helpText ? <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: state === "error" ? "var(--text-error)" : "var(--text-third)" }}>{helpText}</span> : <span />}
        {showCount && maxLength && <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "var(--text-third)" }}>{len}/{maxLength}</span>}
      </div>
    </div>
  );
}
export default TextArea;
