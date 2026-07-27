import * as React from "react";

/** Tappable list row: optional leading node, title, trailing value and chevron. */
export interface ListRowProps extends React.HTMLAttributes<HTMLButtonElement> {
  leading?: React.ReactNode;
  title?: React.ReactNode;
  value?: React.ReactNode;
  chevron?: boolean;
}
export declare function ListRow(props: ListRowProps): React.JSX.Element;
export default ListRow;
