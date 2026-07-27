import React from "react";

/**
 * Banner — rounded promo slot (radius-8). Drop in an image via `src` or custom `children`;
 * pagination pills show carousel position.
 */
export function Banner({ src, alt = "", children, height = 140, current, total, style = {}, ...rest }) {
  return (
    <div style={{ position: "relative", width: "100%", height, borderRadius: "calc(var(--radius-s) * 1px)", overflow: "hidden", background: "var(--surface-background-accent-1)", ...style }} {...rest}>
      {src ? <img src={src} alt={alt} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /> : children}
      {total > 0 && (
        <div style={{ position: "absolute", right: 12, bottom: 12, display: "flex", alignItems: "center", gap: 4, padding: "3px 8px", borderRadius: 1000, background: "rgba(17,15,13,0.5)" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 600, color: "#fff" }}>{current}</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgba(255,255,255,0.6)" }}>/ {total}</span>
        </div>
      )}
    </div>
  );
}
export default Banner;
