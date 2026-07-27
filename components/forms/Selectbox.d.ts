import * as React from "react";

/** Dropdown trigger row with a chevron. Shows placeholder vs selected value. */
export interface SelectboxProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value"> {
  value?: string;
  placeholder?: string;
  disabled?: boolean;
}
export declare function Selectbox(props: SelectboxProps): React.JSX.Element;
export default Selectbox;
