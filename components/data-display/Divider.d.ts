import * as React from "react";

/** Section separator: a 1px hairline (`line`) or an 8px filled band (`block`). */
export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "line" | "block";
}
export declare function Divider(props: DividerProps): React.JSX.Element;
export default Divider;
