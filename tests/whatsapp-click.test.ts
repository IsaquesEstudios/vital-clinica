import { expect, test } from "bun:test";
import { buildWhatsAppMessage, buildWhatsAppUrl, trackWhatsAppClick } from "../src/lib/whatsapp";

for (const position of ["home", "service", "footer", "contact"]) {
  test(`queues exactly one WhatsApp event for ${position}`, () => {
    const browser = { dataLayer: [] as unknown[], location: { pathname: "/ecocardiograma/" } };
    trackWhatsAppClick(position, browser);
    expect(browser.dataLayer).toEqual([{
      event: "whatsapp_click",
      link_url: "https://wa.me/5567984573508",
      link_position: position,
      page_path: "/ecocardiograma/",
    }]);
  });
}

test("preserves the existing GTM queue and queues clicks before GTM loads", () => {
  const startup = { event: "gtm.js" };
  const browser = { dataLayer: [startup] as unknown[], location: { pathname: "/" } };
  trackWhatsAppClick("home", browser);
  expect(browser.dataLayer).toHaveLength(2);
  expect(browser.dataLayer[0]).toBe(startup);
  const fresh: { dataLayer?: unknown[]; location: { pathname: string } } = { location: { pathname: "/" } };
  trackWhatsAppClick("footer", fresh);
  expect(fresh.dataLayer).toHaveLength(1);
});

test("does not require browser globals during static rendering", () => {
  expect(() => trackWhatsAppClick("home")).not.toThrow();
});

test("service pages ask about that service by name", () => {
  expect(buildWhatsAppMessage("Ecocardiograma")).toBe("Olá, gostaria de mais informações sobre Ecocardiograma.");
});

test("broader pages use the general greeting", () => {
  expect(buildWhatsAppMessage()).toBe("Olá, vim do site e gostaria de tirar algumas dúvidas.");
  expect(buildWhatsAppMessage("  ")).toBe("Olá, vim do site e gostaria de tirar algumas dúvidas.");
});

test("the WhatsApp link carries the clinic number and the message intact", () => {
  const url = new URL(buildWhatsAppUrl(buildWhatsAppMessage("Holter 24h")));
  expect(url.origin + url.pathname).toBe("https://wa.me/5567984573508");
  expect(url.searchParams.get("text")).toBe("Olá, gostaria de mais informações sobre Holter 24h.");
});
