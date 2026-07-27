import * as React from "react";

/** Transient status message with a leading semantic icon. */
export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  state?: "success" | "error" | "notice";
}
export declare function Toast(props: ToastProps): React.JSX.Element;
export default Toast;
