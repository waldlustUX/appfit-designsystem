import * as React from "react";

/**
 * Fixed bottom app tab bar with icon + label items.
 * @startingPoint section="Navigation" subtitle="App bottom navigation bar" viewport="375x64"
 */
export interface BottomNavItem { icon: string; label: string; }
export interface BottomNavigationProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  items?: BottomNavItem[];
  value?: number;
  onChange?: (index: number) => void;
}
export declare function BottomNavigation(props: BottomNavigationProps): React.JSX.Element;
export default BottomNavigation;
