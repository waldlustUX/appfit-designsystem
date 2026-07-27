import React from "react";

/**
 * Switch — on/off toggle. 46px track / 20px knob, radius-12 track.
 * Off: raised track + unselected knob. On: soft accent track + accent knob.
 */
export function Switch({ checked = false, disabled = false, onChange, style = {}, ...rest }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={disabled ? undefined : () => onChange && onChange(!checked)}
      style={{
        position: "relative",
        width: 46,
        height: 24,
        borderRadius: 12,
        border: "none",
        padding: 0,
        background: checked ? "var(--icon-accent-2)" : "var(--surface-background-raised)",
        cursor: disabled ? "default" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "background 140ms ease",
        ...style,
      }}
      {...rest}
    >
      <span style={{
        position: "absolute",
        top: 2,
        left: checked ? 24 : 2,
        width: 20,
        height: 20,
        borderRadius: 1000,
        background: checked ? "var(--icon-accent)" : "var(--icon-unselected)",
        transition: "left 140ms ease, background 140ms ease",
      }} />
    </button>
  );
}
export default Switch;
