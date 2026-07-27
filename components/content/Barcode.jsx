import React from "react";

/**
 * Barcode — membership / coupon barcode block. Renders generative Code-128-style bars
 * from `value` with the number printed beneath (used on the wallet / prepaid screens).
 */
export function Barcode({ value = "8801234 567890", height = 72, style = {}, ...rest }) {
  // Deterministic bar widths derived from the value string.
  const bars = [];
  let seed = 0;
  for (let i = 0; i < value.length; i++) seed = (seed * 31 + value.charCodeAt(i)) >>> 0;
  const rnd = () => { seed = (seed * 1103515245 + 12345) >>> 0; return (seed >> 16) & 0xff; };
  for (let i = 0; i < 60; i++) {
    bars.push({ w: 1 + (rnd() % 3), on: rnd() % 2 === 0 || i % 7 === 0 });
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: 16, background: "var(--surface-background-pure)", borderRadius: 12, ...style }} {...rest}>
      <div style={{ display: "flex", alignItems: "stretch", gap: 1, height, width: "100%", justifyContent: "center" }}>
        {bars.map((b, i) => (
          <span key={i} style={{ width: b.w, background: b.on ? "var(--color-gray-warm-009)" : "transparent" }} />
        ))}
      </div>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, letterSpacing: "0.15em", color: "var(--text-secondary)" }}>{value}</span>
    </div>
  );
}
export default Barcode;
