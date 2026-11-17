/**
 * One place to record what visitors do with the tools. Events go to whichever analytics is loaded
 * (Google Analytics, Plausible, or a tag manager's dataLayer). With none configured, nothing happens.
 * Event names in use: tool_start, tool_step, tool_result, lead_submit, lead_delivered, lead_handoff,
 * prompt_copy, whatsapp_click.
 */
type Props = Record<string, string | number | boolean | undefined>;

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  plausible?: (event: string, options?: { props?: Props }) => void;
};

export function track(event: string, props: Props = {}) {
  if (typeof window === "undefined") return;
  const w = window as AnalyticsWindow;
  try {
    if (w.gtag) w.gtag("event", event, props);
    else w.dataLayer?.push({ event, ...props });
    w.plausible?.(event, { props });
  } catch {
    // analytics must never break the page
  }
}
