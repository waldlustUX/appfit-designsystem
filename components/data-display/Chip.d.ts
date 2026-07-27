import * as React from "react";

/** Selectable filter chip (pill). Toggle `selected` for the active accent state. */
export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  disabled?: boolean;
}
export declare function Chip(props: ChipProps): React.JSX.Element;
export default Chip;
