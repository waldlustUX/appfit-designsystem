import { Calendar24 } from './Calendar24.jsx';

// figma node: 1515:513 DatePicker (2 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "state=" + __venc(p.state);

export function DatePicker(_p = {}) {
  const props = { ..._p, state: _p.state ?? "selected" };
  const __body0 = () => (
    <div className={props.className} style={{
      width: 320,
      borderRadius: 8,
      backgroundColor: "var(--surface-background-base)",
      boxShadow: "inset 0 0 0 1px var(--border-default)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-m) * 1px)",
      padding: "8px 16px 8px 16px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-m) * 1px)",
      paddingTop: "calc(var(--spacing-s) * 1px)",
      paddingRight: "calc(var(--spacing-m) * 1px)",
      paddingBottom: "calc(var(--spacing-s) * 1px)",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 12,
        lineHeight: 1.399999976158142,
        color: "var(--text-unselected)",
        flexGrow: 1,
        whiteSpace: "nowrap",
      }}>{props.text1 ?? "날짜를 선택하세요"}</span>
      <div style={{
          position: "relative",
          width: 24,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}>{props.icon1 ?? <Calendar24 />}</div>
    </div>
  );
  const __body1 = () => (
    <div className={props.className} style={{
      width: 320,
      borderRadius: 8,
      backgroundColor: "var(--surface-background-base)",
      boxShadow: "inset 0 0 0 1px var(--border-default)",
      display: "flex",
      flexDirection: "row",
      gap: "calc(var(--spacing-m) * 1px)",
      padding: "8px 16px 8px 16px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-m) * 1px)",
      paddingTop: "calc(var(--spacing-s) * 1px)",
      paddingRight: "calc(var(--spacing-m) * 1px)",
      paddingBottom: "calc(var(--spacing-s) * 1px)",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 12,
        lineHeight: 1.399999976158142,
        color: "var(--text-secondary)",
        flexGrow: 1,
        whiteSpace: "nowrap",
      }}>{props.text1 ?? "YYYY.MM.DD"}</span>
      <div style={{
          position: "relative",
          width: 24,
          flexShrink: 0,
          alignSelf: "stretch",
          height: "auto",
        }}>{props.icon1 ?? <Calendar24 />}</div>
    </div>
  );
  const __impls = {
    // figma: State=Unselected
    "state=unselected": __body0,
    // figma: State=Selected
    "state=selected": __body1,
  };
  return (__impls[__vkey(props)] ?? __body1)();
}
export default DatePicker;
