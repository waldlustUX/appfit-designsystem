// figma node: 39:270 footer
export function Footer(_p = {}) {
  const props = _p;
  return (
    <div className={props.className} style={{
      width: 360,
      display: "flex",
      flexDirection: "column",
      gap: 8,
      padding: "16px 16px 16px 16px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      paddingLeft: "calc(var(--spacing-m) * 1px)",
      paddingTop: "calc(var(--spacing-m) * 1px)",
      paddingRight: "calc(var(--spacing-m) * 1px)",
      paddingBottom: "calc(var(--spacing-m) * 1px)",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 500,
        fontSize: 12,
        whiteSpace: "nowrap",
        lineHeight: 1.399999976158142,
        color: "var(--text-secondary)",
        flexShrink: 0,
      }}>{props.text1 ?? "Title"}</span>
      <span style={{
        position: "relative",
        fontFamily: "\"Spoqa Han Sans Neo\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 400,
        fontSize: 14,
        lineHeight: "26px",
        color: "var(--text-secondary)",
        flexShrink: 0,
        alignSelf: "stretch",
        whiteSpace: "pre-wrap",
      }}>{"1. "}{"유의사항내용입니다. 전달해 주신 유의사항 내용이 반영될 예정입니다. "}{"\n"}{"2. "}{"유의사항내용입니다. 전달해 주신 유의사항 내용이 반영될 예정입니다. "}{"\n"}{"3. "}{"유의사항내용입니다. 전달해 주신 유의사항 내용이 반영될 예정입니다."}</span>
    </div>
  );
}
export default Footer;
