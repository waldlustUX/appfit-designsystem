import * as React from "react";

/** Barcode block with generated bars and a printed number. Deterministic per `value`. */
export interface BarcodeProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  height?: number;
}
export declare function Barcode(props: BarcodeProps): React.JSX.Element;
export default Barcode;
