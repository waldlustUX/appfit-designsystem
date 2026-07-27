import * as React from "react";

/** On/off toggle switch. */
export interface SwitchProps {
  checked?: boolean;
  disabled?: boolean;
  onChange?: (next: boolean) => void;
  style?: React.CSSProperties;
}
export declare function Switch(props: SwitchProps): React.JSX.Element;
export default Switch;
