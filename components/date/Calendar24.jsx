// figma node: 1484:884 Calendar_24
export function Calendar24(_p = {}) {
  const props = _p;
  return (
    <div className={props.className} style={{
      width: 24,
      height: 24,
      overflow: "hidden",
      position: "relative",
      color: "rgb(70,75,80)",
      ...props.style,
    }}>
      <div style={{
        position: "absolute",
        left: 3,
        top: 5,
        width: 18,
        height: 16,
        borderRadius: 2,
        boxShadow: "inset 0 0 0 1px rgb(70,75,80), 0 0 0 1px rgb(70,75,80)",
      }} />
      <svg width={17.500} height={2} viewBox="0 -1 17.500 2" fill="none" style={{
        position: "absolute",
        left: 3.5,
        top: 11,
        width: 17.5,
        height: 2,
      }}>
        <path d={"M 0 0 L 0 1 L 17.5 1 L 17.5 0 L 17.5 -1 L 0 -1 L 0 0 Z"} fill="currentColor" fillRule="nonzero" />
      </svg>
      <svg width={2} height={4} viewBox="-1 0 2 4" fill="none" style={{
        position: "absolute",
        left: 7,
        top: 3,
        width: 2,
        height: 4,
      }}>
        <path d={"M 1 0 C 1 -0.552 0.552 -1 0 -1 C -0.552 -1 -1 -0.552 -1 0 L 0 0 L 1 0 Z M -1 4 C -1 4.552 -0.552 5 0 5 C 0.552 5 1 4.552 1 4 L 0 4 L -1 4 Z M 0 0 L -1 0 L -1 4 L 0 4 L 1 4 L 1 0 L 0 0 Z"} fill="currentColor" fillRule="nonzero" />
      </svg>
      <svg width={2} height={4} viewBox="-1 0 2 4" fill="none" style={{
        position: "absolute",
        left: 17,
        top: 3,
        width: 2,
        height: 4,
      }}>
        <path d={"M 1 0 C 1 -0.552 0.552 -1 0 -1 C -0.552 -1 -1 -0.552 -1 0 L 0 0 L 1 0 Z M -1 4 C -1 4.552 -0.552 5 0 5 C 0.552 5 1 4.552 1 4 L 0 4 L -1 4 Z M 0 0 L -1 0 L -1 4 L 0 4 L 1 4 L 1 0 L 0 0 Z"} fill="currentColor" fillRule="nonzero" />
      </svg>
    </div>
  );
}
export default Calendar24;
