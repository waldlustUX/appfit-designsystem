import React from "react";

/**
 * PaymentButton — full-width checkout CTA (order / pay / add-to-cart bars).
 * 56px tall, primary fill, optional leading price. `disabled` mutes it.
 */
export function PaymentButton({ label = "결제하기", price, status = "primary", disabled = false, onClick, style = {}, ...rest }) {
  const isDisabled = disabled || status === "disabled";
  return (
    <button
      type="button"
      onClick={isDisabled ? undefined : onClick}
      disabled={isDisabled}
      style={{
        display: "flex", alignItems: "center", justifyContent: price ? "space-between" : "center", gap: 12,
        width: "100%", height: 56, padding: "0 24px", boxSizing: "border-box", border: "none",
        borderRadius: "calc(var(--radius-m-2) * 1px)", cursor: isDisabled ? "default" : "pointer",
        background: isDisabled ? "var(--surface-button-disabled)" : status === "secondary" ? "var(--surface-button-secondary)" : "var(--surface-button-default)",
        color: isDisabled ? "var(--text-disabled)" : status === "secondary" ? "var(--text-accent-2)" : "var(--color-gray-warm-000)",
        fontFamily: "var(--font-sans)", transition: "background 120ms ease",
        ...style,
      }}
      {...rest}
    >
      {price != null && <span style={{ fontSize: 18, fontWeight: 700 }}>{price}</span>}
      <span style={{ fontSize: 18, fontWeight: 700 }}>{label}</span>
    </button>
  );
}
export default PaymentButton;
