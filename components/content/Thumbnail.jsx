import React from "react";
import { Icon } from "../../assets/icons/Icon.jsx";

/**
 * Thumbnail — framed image slot. `shape` is rect / rounded (radius-12) / circle.
 * Falls back to a muted placeholder with an image glyph when no `src` is given.
 */
export function Thumbnail({ src, alt = "", shape = "rounded", size = 100, ratio = "1 / 1", style = {}, ...rest }) {
  const radius = shape === "circle" ? "50%" : shape === "rounded" ? 12 : 0;
  return (
    <div style={{
      width: size, aspectRatio: ratio, borderRadius: radius, overflow: "hidden",
      background: "var(--surface-background-raised)", display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0, ...style,
    }} {...rest}>
      {src ? <img src={src} alt={alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        : <Icon name="Image24" size={Math.min(32, size * 0.32)} style={{ color: "var(--icon-disabled)" }} />}
    </div>
  );
}
export default Thumbnail;
