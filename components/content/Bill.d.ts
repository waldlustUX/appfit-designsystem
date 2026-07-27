import * as React from "react";

/** Payment/order summary card: label–value rows + bold total. */
export interface BillRow { label: React.ReactNode; value: React.ReactNode; strong?: boolean; }
export interface BillTotal { label?: React.ReactNode; value: React.ReactNode; }
export interface BillProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: React.ReactNode;
  rows?: BillRow[];
  total?: BillTotal;
}
export declare function Bill(props: BillProps): React.JSX.Element;
export default Bill;
