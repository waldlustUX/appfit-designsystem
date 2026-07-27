import * as React from "react";

/**
 * Compact square floating action button (radius-12) on a pure surface.
 * @startingPoint section="Actions" subtitle="Floating square action, lg / sm" viewport="200x120"
 */
export interface FloatingActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Icon name from the icon set, or a ReactNode. @default "Plus24" */
  icon?: string | React.ReactNode;
  /** @default "lg" */
  size?: "lg" | "sm";
}
export declare function FloatingActionButton(props: FloatingActionButtonProps): React.JSX.Element;
export default FloatingActionButton;
