import * as React from "react";

/** White callout bubble with a directional arrow. */
export interface TooltipProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Side the arrow sits on. @default "bottom" */
  direction?: "top" | "bottom" | "left" | "right";
}
export declare function Tooltip(props: TooltipProps): React.JSX.Element;
export default Tooltip;
