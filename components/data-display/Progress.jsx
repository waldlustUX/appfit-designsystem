import React from "react";

/**
 * Progress — order/status step bar. A rounded track fills to the current step,
 * with a ringed knob at the head and step labels beneath.
 */
export function Progress({ steps = ["결제완료", "주문확인", "제조완료", "픽업완료"], current = 0, style = {}, ...rest }) {
  const n = steps.length;
  const pct = n <= 1 ? 100 : (current / (n - 1)) * 100;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "calc(var(--spacing-s) * 1px)", width: "100%", ...style }} {...rest}>
      <div style={{ position: "relative", height: 23 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 5, height: 14, borderRadius: 20, background: "var(--surface-background-raised)" }} />
        <div style={{ position: "absolute", left: 0, top: 5, height: 14, width: `calc(${pct}% )`, minWidth: 25, maxWidth: "100%", borderRadius: 20, background: "var(--surface-background-accent-2)", transition: "width 240ms ease" }} />
        <div style={{ position: "absolute", top: 0, left: `calc(${pct}% - 11.5px)`, width: 23, height: 23, borderRadius: "50%", background: "var(--surface-background-pure)", boxShadow: "inset 0 0 0 4px rgba(196,131,114,0.6)", transition: "left 240ms ease" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {steps.map((s, i) => (
          <span key={i} style={{
            fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 14, lineHeight: 1.4, textAlign: "center",
            color: i <= current ? "var(--text-primary)" : "var(--text-unselected)",
          }}>{s}</span>
        ))}
      </div>
    </div>
  );
}
export default Progress;
