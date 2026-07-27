import * as React from "react";

/**
 * Product / menu tile with a rounded thumbnail, name, price and optional corner badge.
 * @startingPoint section="Content" subtitle="Product / menu card" viewport="360x220"
 */
export interface ProductCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style"> {
  name?: React.ReactNode;
  price?: React.ReactNode;
  /** Secondary line (options, description). */
  sub?: React.ReactNode;
  /** Thumbnail image URL. */
  image?: string;
  /** Corner SquareBadge label (e.g. "BEST"). */
  badge?: React.ReactNode;
  layout?: "vertical" | "horizontal";
  style?: React.CSSProperties;
}
export declare function ProductCard(props: ProductCardProps): React.JSX.Element;
export default ProductCard;
