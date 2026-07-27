import React from "react";
import { Thumbnail } from "./Thumbnail.jsx";

/**
 * CouponCard — horizontal coupon ticket. Thumbnail + title/description on the left,
 * a dashed perforation, and the benefit value on the right. `expiry` shows a small note.
 */
export function CouponCard({ title = "쿠폰명", desc, value = "무료", image, expiry, disabled = false, style = {}, ...rest }) {
  return (
    <div style={{
      display: "flex", alignItems: "stretch", width: "100%",
      background: "var(--surface-background-pure)", borderRadius: 12, overflow: "hidden",
      boxShadow: "inset 0 0 0 1px var(--border-default)", opacity: disabled ? 0.5 : 1, ...style,
    }} {...rest}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexGrow: 1, padding: 16 }}>
        <Thumbnail src={image} shape="rounded" size={56} />
        <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 16, color: "var(--text-primary)" }}>{title}</span>
          {desc && <span style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "var(--text-third)" }}>{desc}</span>}
          {expiry && <span style={{ fontFamily: "var(--font-sans)", fontSize: 12, color: "var(--text-error)" }}>{expiry}</span>}
        </div>
      </div>
      <div style={{ width: 0, borderLeft: "1px dashed var(--border-default)", margin: "12px 0" }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "0 20px", minWidth: 84 }}>
        <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 18, color: disabled ? "var(--text-disabled)" : "var(--text-accent-1)", textAlign: "center" }}>{value}</span>
      </div>
    </div>
  );
}
export default CouponCard;
