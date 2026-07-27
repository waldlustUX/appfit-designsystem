import * as React from "react";

/** Full-viewport dim scrim placed behind overlays. */
export interface DimProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
}
export declare function Dim(props: DimProps): React.JSX.Element;
export default Dim;
