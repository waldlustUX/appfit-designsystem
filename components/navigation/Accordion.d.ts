import * as React from "react";

/** Collapsible disclosure row with a rotating chevron. Controlled via `open` or uncontrolled via `defaultOpen`. */
export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  title: React.ReactNode;
  /** Shown next to the title only while collapsed. */
  subtitle?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onToggle?: (next: boolean) => void;
}
export declare function Accordion(props: AccordionProps): React.JSX.Element;
export default Accordion;
