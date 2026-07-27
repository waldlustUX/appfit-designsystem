import * as React from "react";

/**
 * Bottom drawer with a titled header, close button, scrollable body and optional footer.
 * @startingPoint section="Feedback" subtitle="Bottom sheet drawer" viewport="375x420"
 */
export interface BottomSheetProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  title?: React.ReactNode;
  footer?: React.ReactNode;
  onDismiss?: () => void;
  /** Render the dim backdrop wrapper. @default true */
  dim?: boolean;
}
export declare function BottomSheet(props: BottomSheetProps): React.JSX.Element;
export default BottomSheet;
