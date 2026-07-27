import * as React from "react";

/** Dark transient message bar with an optional trailing action link. */
export interface SnackbarProps extends React.HTMLAttributes<HTMLDivElement> {
  action?: React.ReactNode;
  onAction?: () => void;
}
export declare function Snackbar(props: SnackbarProps): React.JSX.Element;
export default Snackbar;
