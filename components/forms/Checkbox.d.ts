import * as React from "react";

/** Square checkbox, optionally with an inline label. Filled dark box + white tick when on. */
export interface CheckboxProps {
  checked?: boolean;
  /** Box edge in px. @default 20 */
  size?: 20 | 24;
  disabled?: boolean;
  onChange?: (next: boolean) => void;
  label?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function Checkbox(props: CheckboxProps): React.JSX.Element;
export default Checkbox;
