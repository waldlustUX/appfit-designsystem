import React from "react";
import { Divider } from "../data-display/Divider.jsx";

/**
 * Bill — payment / order summary card. Title, label–value rows, a hairline, then a bold total.
 */
export function Bill({ title = "결제정보", rows = [], total, style = {}, ...rest }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column", gap: "calc(var(--spacing-m) * 1px)", width: "100%",
      padding: 16, boxSizing: "border-box", borderRadius: "calc(var(--radius-s) * 1px)",
      background: "var(--surface-background-pure)", boxShadow: "inset 0 0 0 1px var(--border-default)", ...style,
    }} {...rest}>
      {title && <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 16, color: "var(--text-primary)" }}>{title}</span>}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {rows.map((r, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "var(--text-secondary)" }}>{r.label}</span>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: r.strong ? "var(--text-primary)" : "var(--text-secondary)", fontWeight: r.strong ? 700 : 400, textAlign: "right" }}>{r.value}</span>
          </div>
        ))}
        {total && (
          <React.Fragment>
            <Divider variant="line" style={{ margin: "4px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 14, color: "var(--text-primary)" }}>{total.label || "결제금액"}</span>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "var(--text-primary)" }}>{total.value}</span>
            </div>
          </React.Fragment>
        )}
      </div>
    </div>
  );
}
export default Bill;
