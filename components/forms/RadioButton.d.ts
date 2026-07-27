import * as React from "react";

/** Circular radio for single-select groups, optionally with an inline label. */
export interface RadioButtonProps {
  checked?: boolean;
  /** Ring diameter in px. @default 18 */
  size?: 18 | 24;
  disabled?: boolean;
  onChange?: (next: true) => void;
  label?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function RadioButton(props: RadioButtonProps): React.JSX.Element;
export default RadioButton;
