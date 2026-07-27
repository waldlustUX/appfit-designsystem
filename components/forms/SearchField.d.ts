import * as React from "react";

/** Search input with leading magnifier and a trailing clear button. */
export interface SearchFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "style"> {
  onClear?: () => void;
  disabled?: boolean;
  style?: React.CSSProperties;
}
export declare function SearchField(props: SearchFieldProps): React.JSX.Element;
export default SearchField;
