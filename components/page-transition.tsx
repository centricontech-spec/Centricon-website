import { ViewTransition, type ReactNode } from "react";

/**
 * Wraps a page so navigating between pages plays a short "cut": the old page dims and lifts away,
 * the new one is revealed from the bottom like a film gate opening. The header stays put.
 * Browsers without the View Transitions API simply swap pages as before.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
