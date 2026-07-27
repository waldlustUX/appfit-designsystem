import * as React from "react";

/** Quantity stepper with round −/+ controls and a centred numeral. */
export interface AmountCtrlProps {
  value?: number;
  min?: number;
  max?: number;
  onChange?: (next: number) => void;
  style?: React.CSSProperties;
}
export declare function AmountCtrl(props: AmountCtrlProps): React.JSX.Element;
export default AmountCtrl;
