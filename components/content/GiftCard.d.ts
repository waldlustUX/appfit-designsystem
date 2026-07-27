import * as React from "react";

/**
 * Prepaid / gift card face in the brand colour, with wordmark, balance and masked number.
 * @startingPoint section="Content" subtitle="Prepaid / gift card face" viewport="360x230"
 */
export interface GiftCardProps extends React.HTMLAttributes<HTMLDivElement> {
  brand?: React.ReactNode;
  balance?: React.ReactNode;
  number?: React.ReactNode;
  variant?: "primary" | "dark" | "light";
}
export declare function GiftCard(props: GiftCardProps): React.JSX.Element;
export default GiftCard;
