import React from "react";

/**
 * Checkbox — square check control. Off: 1px hairline box. On: filled dark box with a white tick.
 * Optional `label` renders an inline row (16px body) to the right.
 */
export function Checkbox({ checked = false, size = 20, disabled = false, onChange, label, style = {}, ...rest }) {
  const radius = size === 24 ? 5 : 4;
  const box = (
    <span style={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: size,
      height: size,
      borderRadius: radius,
      flexShrink: 0,
      background: checked ? "var(--icon-default)" : "transparent",
      boxShadow: checked ? "none" : "inset 0 0 0 1.6px var(--icon-unselected)",
      transition: "background 120ms ease",
    }}>
      {checked && (
        <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 12 12" fill="none">
          <path d="M2.5 6.2L4.9 8.6L9.5 3.6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
  const control = (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      onClick={disabled ? undefined : () => onChange && onChange(!checked)}
      style={{
        display: "inline-flex", alignItems: "center", gap: 6, border: "none", background: "none",
        padding: 0, cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.4 : 1, ...(label ? {} : style),
      }}
      {...(label ? {} : rest)}
    >
      {box}
      {label && <span style={{ fontFamily: "var(--font-sans)", fontSize: 16, color: "var(--text-primary)", whiteSpace: "nowrap" }}>{label}</span>}
    </button>
  );
  return control;
}
export default Checkbox;
