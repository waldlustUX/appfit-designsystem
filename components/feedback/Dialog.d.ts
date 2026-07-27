import * as React from "react";

/**
 * Centred confirmation modal with title, body and an action row, over a dim backdrop.
 * @startingPoint section="Feedback" subtitle="Confirmation dialog + backdrop" viewport="360x300"
 */
export interface DialogProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  title?: React.ReactNode;
  /** Buttons for the footer row (e.g. two <Button>s). */
  actions?: React.ReactNode;
  /** Called when the backdrop is clicked. */
  onDismiss?: () => void;
}
export declare function Dialog(props: DialogProps): React.JSX.Element;
export default Dialog;
