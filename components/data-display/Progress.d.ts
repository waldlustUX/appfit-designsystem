import * as React from "react";

/**
 * Multi-step order/status progress bar with a ringed knob and step labels.
 * @startingPoint section="Data display" subtitle="Order status step bar" viewport="360x70"
 */
export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  steps?: string[];
  /** Zero-based index of the current step. @default 0 */
  current?: number;
}
export declare function Progress(props: ProgressProps): React.JSX.Element;
export default Progress;
