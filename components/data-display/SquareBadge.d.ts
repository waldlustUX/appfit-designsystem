import * as React from "react";

/** Flat square label for tagging product cards. White text on a solid fill. */
export interface SquareBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: "black" | "brown" | "grey";
}
export declare function SquareBadge(props: SquareBadgeProps): React.JSX.Element;
export default SquareBadge;
