export const WHATSAPP_URL = "https://wa.me/5567984573508";

export const WHATSAPP_GENERAL_MESSAGE = "Olá, vim do site e gostaria de tirar algumas dúvidas.";

/** Service pages name the service; broader pages use the general greeting. */
export function buildWhatsAppMessage(serviceTitle?: string) {
  const title = serviceTitle?.trim();
  return title ? `Olá, gostaria de mais informações sobre ${title}.` : WHATSAPP_GENERAL_MESSAGE;
}

export function buildWhatsAppUrl(message: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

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
