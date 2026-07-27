import * as React from "react";

/**
 * Segmented tab bar. `line` = underlined tabs, `solid` = pill group on a tray.
 * @startingPoint section="Navigation" subtitle="Line & solid tab bars" viewport="360x100"
 */
export interface TabProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items?: string[];
  /** Active index. @default 0 */
  value?: number;
  onChange?: (index: number) => void;
  variant?: "line" | "solid";
}
export declare function Tab(props: TabProps): React.JSX.Element;
export default Tab;
