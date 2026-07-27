import * as React from "react";

/**
 * Primary action control. Warm mocha primary, radius-20, three sizes.
 * @startingPoint section="Actions" subtitle="Primary / secondary / line / text buttons" viewport="360x120"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. @default "primary" */
  variant?: "primary" | "secondary" | "line" | "text";
  /** Size. @default "md" */
  size?: "lg" | "md" | "sm";
  /** Stretch to container width. @default false */
  fullWidth?: boolean;
  disabled?: boolean;
  /** Element rendered before the label. */
  leftIcon?: React.ReactNode;
  /** Element rendered after the label. */
  rightIcon?: React.ReactNode;
}

export declare function Button(props: ButtonProps): React.JSX.Element;
export default Button;
