import React from "react";
import { Icon } from "../../assets/icons/Icon.jsx";

/**
 * Accordion — collapsible disclosure row. 52px header (16px medium title + optional subtitle),
 * chevron rotates on open, body reveals below.
 */
export function Accordion({ title, subtitle, children, open, defaultOpen = false, onToggle, style = {}, ...rest }) {
  const [internal, setInternal] = React.useState(defaultOpen);
  const isOpen = open == null ? internal : open;
  const toggle = () => {
    if (open == null) setInternal(!isOpen);
    if (onToggle) onToggle(!isOpen);
  };
  return (
    <div style={{ width: "100%", ...style }} {...rest}>
      <button type="button" onClick={toggle} style={{
        display: "flex", alignItems: "center", gap: "calc(var(--spacing-m) * 1px)", width: "100%",
        height: 52, padding: "8px 16px", boxSizing: "border-box", border: "none", background: "none", cursor: "pointer",
      }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, flexGrow: 1, textAlign: "left" }}>
          <span style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 16, color: "var(--text-primary)" }}>{title}</span>
          {subtitle && !isOpen && <span style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "var(--text-unselected)" }}>{subtitle}</span>}
        </span>
        <Icon name="ArrowDown16" size={16} style={{ color: "var(--icon-default)", flexShrink: 0, transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 160ms ease" }} />
      </button>
      {isOpen && (
        <div style={{ padding: "0 16px 16px", fontFamily: "var(--font-sans)", fontSize: 14, lineHeight: 1.6, color: "var(--text-secondary)", whiteSpace: "pre-wrap" }}>{children}</div>
      )}
    </div>
  );
}
export default Accordion;
