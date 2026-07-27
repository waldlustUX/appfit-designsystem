import * as React from "react";

/** Multi-line text input with optional title, help text and character counter. */
export interface TextAreaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "style" | "rows"> {
  title?: React.ReactNode;
  helpText?: React.ReactNode;
  state?: "default" | "active" | "error" | "disabled";
  disabled?: boolean;
  rows?: number;
  maxLength?: number;
  showCount?: boolean;
  style?: React.CSSProperties;
}
export declare function TextArea(props: TextAreaProps): React.JSX.Element;
export default TextArea;
