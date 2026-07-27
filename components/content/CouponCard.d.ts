import * as React from "react";

/**
 * Coupon ticket: thumbnail + title/desc, dashed perforation, benefit value.
 * @startingPoint section="Content" subtitle="Coupon ticket card" viewport="360x110"
 */
export interface CouponCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: React.ReactNode;
  desc?: React.ReactNode;
  /** Benefit value shown on the right (e.g. "3,000원", "무료"). */
  value?: React.ReactNode;
  image?: string;
  /** Expiry note (rendered in the error colour). */
  expiry?: React.ReactNode;
  disabled?: boolean;
}
export declare function CouponCard(props: CouponCardProps): React.JSX.Element;
export default CouponCard;
