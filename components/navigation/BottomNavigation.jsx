import React from "react";
import { Icon } from "../../assets/icons/Icon.jsx";

/**
 * BottomNavigation — fixed app tab bar. Five icon+label items; the selected item is dark,
 * the rest are muted warm-grey. Defaults mirror the Waldlust app (home / coupon / stamp / gift / menu).
 */
const DEFAULT_ITEMS = [
  { icon: "Home24", label: "홈" },
  { icon: "Coupon24", label: "쿠폰" },
  { icon: "Stamp24", label: "스탬프" },
  { icon: "Gift24", label: "선물함" },
  { icon: "More24", label: "전체" },
];

export function BottomNavigation({ items = DEFAULT_ITEMS, value = 0, onChange, style = {}, ...rest }) {
  return (
    <nav style={{
      display: "flex", alignItems: "stretch", width: "100%",
      background: "var(--surface-background-pure)", borderTop: "1px solid var(--border-default)",
      paddingBottom: 8, ...style,
    }} {...rest}>
      {items.map((it, i) => {
        const active = i === value;
        return (
          <button key={i} type="button" onClick={() => onChange && onChange(i)} style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
            padding: "8px 0 4px", border: "none", background: "none", cursor: "pointer",
            color: active ? "var(--text-primary)" : "var(--color-gray-warm-004)",
          }}>
            <Icon name={it.icon} size={24} />
            <span style={{ fontFamily: "var(--font-sans)", fontSize: 10, fontWeight: active ? 600 : 400, lineHeight: 1.3 }}>{it.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
export default BottomNavigation;
