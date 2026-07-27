import * as React from "react";

/** Framed image slot with rect / rounded / circle shape and a placeholder fallback. */
export interface ThumbnailProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  shape?: "rect" | "rounded" | "circle";
  size?: number;
  /** CSS aspect-ratio, e.g. "1 / 1" or "3 / 2". @default "1 / 1" */
  ratio?: string;
}
export declare function Thumbnail(props: ThumbnailProps): React.JSX.Element;
export default Thumbnail;
