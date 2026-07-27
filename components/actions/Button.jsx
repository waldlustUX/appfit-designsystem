import React from "react";

/**
 * Button — primary action control.
 * Sizes and radii follow the Figma "button" set (lg 56 / md 36 / sm 28, radius 20).
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  leftIcon = null,
  rightIcon = null,
  style = {},
  ...rest
}) {
  const sizes = {
    lg: { height: 56, padding: "0 20px", fontSize: 18, fontWeight: 700, gap: 6 },
    md: { height: 36, padding: "0 14px", fontSize: 14, fontWeight: 700, gap: 4 },
    sm: { height: 28, padding: "0 12px", fontSize: 14, fontWeight: 400, gap: 4 },
  };
  const sz = sizes[size] || sizes.md;

  const variants = {
    primary: { background: "var(--surface-button-default)", color: "var(--color-gray-warm-000)", boxShadow: "none" },
    secondary: { background: "var(--surface-button-secondary)", color: "var(--color-gray-warm-006)", boxShadow: "none" },
    line: { background: "transparent", color: "var(--color-core-primary-002)", boxShadow: "inset 0 0 0 1px var(--color-core-primary-002)" },
    text: { background: "transparent", color: "var(--text-primary)", boxShadow: "none", textDecoration: "underline", padding: "0 4px" },
  };
  const vr = disabled
    ? { background: "var(--color-gray-warm-003)", color: "var(--color-gray-warm-006)", boxShadow: "none" }
    : variants[variant] || variants.primary;

  return (
    <button
      type="button"
      disabled={disabled}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: sz.gap,
        width: fullWidth ? "100%" : "fit-content",
        height: sz.height,
        padding: vr.padding || sz.padding,
        border: "none",
        borderRadius: "calc(var(--radius-xl) * 1px)",
        fontFamily: "var(--font-sans)",
        fontSize: sz.fontSize,
        fontWeight: sz.fontWeight,
        lineHeight: 1.4,
        letterSpacing: "-0.01em",
        whiteSpace: "nowrap",
        cursor: disabled ? "default" : "pointer",
        transition: "background 120ms ease, opacity 120ms ease",
        boxSizing: "border-box",
        ...vr,
        ...style,
      }}
      {...rest}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}
export default Button;
