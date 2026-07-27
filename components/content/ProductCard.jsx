import React from "react";
import { SquareBadge } from "../data-display/SquareBadge.jsx";

/**
 * ProductCard — menu / product tile. `vertical` stacks image over text; `horizontal` places
 * a 100px thumbnail beside the text. Thumbnail is a white rounded-12 tile with a soft shadow.
 */
export function ProductCard({
  name = "상품명", price, sub, image, badge, layout = "vertical", onClick, style = {}, ...rest
}) {
  const thumb = (size) => (
    <div style={{ position: "relative", width: size, height: size, borderRadius: 12, background: "var(--surface-background-pure)", boxShadow: "inset 0 0 0 1px var(--gray-2), 0 0 4px 0 rgba(0,0,0,0.14)", overflow: "hidden", flexShrink: 0 }}>
      {image ? <img src={image} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : null}
      {badge && <div style={{ position: "absolute", left: 0, top: 0 }}><SquareBadge color="brown">{badge}</SquareBadge></div>}
    </div>
  );
  if (layout === "horizontal") {
    return (
      <div onClick={onClick} style={{ display: "flex", gap: "calc(var(--spacing-m) * 1px)", alignItems: "flex-start", cursor: onClick ? "pointer" : "default", ...style }} {...rest}>
        {thumb(100)}
        <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 16, lineHeight: "24px", color: "var(--text-secondary)" }}>{name}</span>
          {sub && <span style={{ fontFamily: "var(--font-sans)", fontSize: 14, lineHeight: "20px", color: "var(--text-third)" }}>{sub}</span>}
          {price != null && <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 16, lineHeight: "24px", color: "var(--text-primary)" }}>{price}</span>}
        </div>
      </div>
    );
  }
  return (
    <div onClick={onClick} style={{ display: "flex", flexDirection: "column", gap: 8, width: 160, cursor: onClick ? "pointer" : "default", ...style }} {...rest}>
      {thumb(160)}
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 16, lineHeight: 1.4, color: "var(--text-primary)" }}>{name}</span>
        {sub && <span style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "var(--text-third)" }}>{sub}</span>}
        {price != null && <span style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 16, color: "var(--text-primary)" }}>{price}</span>}
      </div>
    </div>
  );
}
export default ProductCard;
