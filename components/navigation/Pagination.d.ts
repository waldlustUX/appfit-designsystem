import * as React from 'react';
export interface PaginationProps {
  className?: string;
  style?: React.CSSProperties;
  /** Text content; defaults to "2 ㅣ 10". */
  text1?: string;
}
export declare const Pagination: React.FC<PaginationProps>;
export default Pagination;
