import React from "react";

/**
 * RadioButton — circular single-select. Off: 1px ring. On: ring + filled inner dot.
 * Optional `label` renders an inline row to the right.
 */
export function RadioButton({ checked = false, size = 18, disabled = false, onChange, label, style = {}, ...rest }) {
  const ring = (
    <span style={{
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: size,
      height: size,
      borderRadius: "50%",
      flexShrink: 0,
      boxShadow: `inset 0 0 0 1.6px ${checked ? "var(--icon-default)" : "var(--icon-unselected)"}`,
    }}>
      {checked && <span style={{ width: size * 0.44, height: size * 0.44, borderRadius: "50%", background: "var(--icon-default)" }} />}
    </span>
  );
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      disabled={disabled}
      onClick={disabled ? undefined : () => onChange && onChange(true)}
      style={{
        display: "inline-flex", alignItems: "center", gap: 6, border: "none", background: "none",
        padding: 0, cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.4 : 1, ...style,
      }}
      {...rest}
    >
      {ring}
      {label && <span style={{ fontFamily: "var(--font-sans)", fontSize: 16, color: "var(--text-primary)", whiteSpace: "nowrap" }}>{label}</span>}
    </button>
  );
}
export default RadioButton;
