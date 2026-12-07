import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const root = readFileSync("src/routes/__root.tsx", "utf8");
const bootstrap = root.match(/const tagManagerBootstrap = `([\s\S]*?)`;/)?.[1];
if (!bootstrap) throw new Error("Missing GTM bootstrap");

function environment(existingLayer: unknown[] = []) {
  const scripts: Array<Record<string, unknown>> = [];
  const append = (script: Record<string, unknown>) => scripts.push(script);
  return {
    scripts,
    window: { dataLayer: existingLayer },
    document: {
      getElementById: (id: string) => scripts.find((script) => script['id'] === id),
      getElementsByTagName: () => [{ parentNode: { insertBefore: append } }],
      createElement: () => ({}),
      head: { appendChild: append },
    },
  };
}

test("initializes the supplied GTM container with its startup event", () => {
  const context = environment();
  runInNewContext(bootstrap, context);
  expect(context.scripts[0]?.['src']).toBe("https://www.googletagmanager.com/gtm.js?id=GTM-TSJ5GR7C");
  expect(context.scripts[0]?.['async']).toBe(true);
  expect(context.window.dataLayer).toHaveLength(1);
  expect(context.window.dataLayer[0]).toMatchObject({ event: "gtm.js" });
});

test("does not reload GTM or duplicate startup events when executed again", () => {
  const context = environment();
  runInNewContext(bootstrap, context);
  runInNewContext(bootstrap, context);
  expect(context.scripts).toHaveLength(1);
  expect(context.window.dataLayer).toHaveLength(1);
});

test("preserves events already queued by other integrations", () => {
  const queuedEvent = { event: "consent_initialized" };
  const context = environment([queuedEvent]);
  runInNewContext(bootstrap, context);
  expect(context.window.dataLayer[0]).toBe(queuedEvent);
  expect(context.window.dataLayer).toHaveLength(2);
});

test("can initialize before any other script element exists", () => {
  const context = environment();
  context.document.getElementsByTagName = () => [];
  runInNewContext(bootstrap, context);
  expect(context.scripts).toHaveLength(1);
});