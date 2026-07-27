import * as React from "react";

/** Small tinted status pill. */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: "gray" | "red" | "blue" | "green";
}
export declare function Badge(props: BadgeProps): React.JSX.Element;
export default Badge;
