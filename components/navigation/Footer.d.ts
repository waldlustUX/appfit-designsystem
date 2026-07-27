import * as React from 'react';
export interface FooterProps {
  className?: string;
  style?: React.CSSProperties;
  /** Text content; defaults to "Title". */
  text1?: string;
}
export declare const Footer: React.FC<FooterProps>;
export default Footer;
