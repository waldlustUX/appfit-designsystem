import * as React from "react";

/** Rounded promotional banner slot with optional image and carousel pagination pill. */
export interface BannerProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  height?: number;
  /** 1-based current slide. */
  current?: number;
  total?: number;
}
export declare function Banner(props: BannerProps): React.JSX.Element;
export default Banner;
