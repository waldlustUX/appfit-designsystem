import React from "react";

/**
 * GiftCard — prepaid / gift card face. Rounded-16 tile in the brand colour with the
 * wordmark, balance and a masked card number. `variant` switches the fill.
 */
export function GiftCard({ brand = "WALDLUST", balance, number = "•••• •••• •••• 1234", variant = "primary", style = {}, ...rest }) {
  const fills = {
    primary: { background: "var(--color-core-primary-002)", color: "var(--color-gray-warm-000)" },
    dark: { background: "var(--color-gray-warm-009)", color: "var(--color-gray-warm-000)" },
    light: { background: "var(--color-core-secondary-001)", color: "var(--text-accent-2)" },
  };
  const f = fills[variant] || fills.primary;
  return (
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      width: "100%", maxWidth: 340, aspectRatio: "1.586 / 1", padding: 24, boxSizing: "border-box",
      borderRadius: 16, ...f, ...style,
    }} {...rest}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, letterSpacing: "0.08em" }}>{brand}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {balance != null && <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 28, letterSpacing: "-0.01em" }}>{balance}</span>}
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, letterSpacing: "0.1em", opacity: 0.85 }}>{number}</span>
      </div>
    </div>
  );
}
export default GiftCard;
