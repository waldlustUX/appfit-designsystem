import * as React from "react";

/**
 * Labelled single-line text input with optional title, help text and clear button.
 * @startingPoint section="Forms" subtitle="Title + input + help text, all states" viewport="360x110"
 */
export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "style"> {
  title?: React.ReactNode;
  helpText?: React.ReactNode;
  /** Border treatment. @default "default" */
  state?: "default" | "active" | "error" | "disabled";
  disabled?: boolean;
  /** Show a trailing clear button when there is a value. */
  clearable?: boolean;
  onClear?: () => void;
  style?: React.CSSProperties;
  inputStyle?: React.CSSProperties;
}
export declare function TextField(props: TextFieldProps): React.JSX.Element;
export default TextField;
