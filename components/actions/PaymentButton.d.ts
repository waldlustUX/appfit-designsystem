import * as React from "react";

/**
 * Full-width checkout call-to-action bar. Optional leading price + label.
 * @startingPoint section="Actions" subtitle="Full-width checkout CTA bar" viewport="375x88"
 */
export interface PaymentButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "style"> {
  label?: React.ReactNode;
  /** Optional leading price string (e.g. "12,000원"). */
  price?: React.ReactNode;
  status?: "primary" | "secondary" | "disabled";
  disabled?: boolean;
  style?: React.CSSProperties;
}
export declare function PaymentButton(props: PaymentButtonProps): React.JSX.Element;
export default PaymentButton;
