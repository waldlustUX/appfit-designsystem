import * as React from 'react';
export interface DatePickerProps {
  className?: string;
  style?: React.CSSProperties;
  state?: "selected" | "unselected";
  /** Text content; defaults to "날짜를 선택하세요". */
  text1?: string;
  /** Swappable nested instance; defaults to the design's. */
  icon1?: React.ReactNode;
}
export declare const DatePicker: React.FC<DatePickerProps>;
export default DatePicker;
