import React from "react";

/**
 * AmountCtrl — quantity stepper. Round 20px −/+ buttons flanking a Spoqa numeral.
 */
export function AmountCtrl({ value = 1, min = 1, max = 99, onChange, style = {}, ...rest }) {
  const step = (delta) => {
    const next = Math.min(max, Math.max(min, value + delta));
    if (next !== value && onChange) onChange(next);
  };
  const btn = (disabled) => ({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 20,
    height: 20,
    borderRadius: 1000,
    boxShadow: "inset 0 0 0 1px var(--color-gray-warm-004)",
    background: "transparent",
    color: disabled ? "var(--icon-disabled)" : "var(--color-gray-warm-009)",
    cursor: disabled ? "default" : "pointer",
    padding: 0,
    lineHeight: 0,
  });
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, ...style }} {...rest}>
      <button type="button" aria-label="decrease" onClick={() => step(-1)} disabled={value <= min} style={btn(value <= min)}>
        <svg width="10" height="2" viewBox="0 0 10 2"><rect width="10" height="2" rx="1" fill="currentColor" /></svg>
      </button>
      <span style={{ minWidth: 20, textAlign: "center", fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 400, color: "var(--color-gray-warm-009)" }}>{value}</span>
      <button type="button" aria-label="increase" onClick={() => step(1)} disabled={value >= max} style={btn(value >= max)}>
        <svg width="10" height="10" viewBox="0 0 10 10"><rect x="4" width="2" height="10" rx="1" fill="currentColor" /><rect y="4" width="10" height="2" rx="1" fill="currentColor" /></svg>
      </button>
    </div>
  );
}
export default AmountCtrl;
