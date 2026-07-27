import * as React from "react";

/**
 * Mobile app top bar: back chevron, centred title, right action slot.
 * @startingPoint section="Navigation" subtitle="Mobile app header bar" viewport="375x56"
 */
export interface HeaderProps extends React.HTMLAttributes<HTMLElement> {
  title?: React.ReactNode;
  onBack?: () => void;
  /** Right-side action icons/buttons. */
  actions?: React.ReactNode;
  showBack?: boolean;
  border?: boolean;
}
export declare function Header(props: HeaderProps): React.JSX.Element;
export default Header;
