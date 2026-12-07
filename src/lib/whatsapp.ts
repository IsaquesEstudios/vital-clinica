export const WHATSAPP_URL = "https://wa.me/5567984573508";

type TrackingBrowser = {
  dataLayer?: unknown[];
  location: { pathname: string };
};

export function trackWhatsAppClick(
  position: string,
  browser: TrackingBrowser | undefined = typeof window === "undefined" ? undefined : window,
) {
  if (!browser) return;
  browser.dataLayer = browser.dataLayer || [];
  browser.dataLayer.push({
    event: "whatsapp_click",
    link_url: WHATSAPP_URL,
    link_position: position,
    page_path: browser.location.pathname,
  });
}