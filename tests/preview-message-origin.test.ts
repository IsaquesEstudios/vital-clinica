import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const route = readFileSync("src/routes/[__component].preview.$.tsx", "utf8");
const plugin = readFileSync("mockupPreviewPlugin.ts", "utf8");
const parentWindow = {};
const guards = [route, plugin].flatMap((source) =>
  [...source.matchAll(/if \(event\.source !== parent\) return;([\s\S]*?)(?=const schemaProps|const next)/g)].map(
    ([guard]) => new Function("event", "parent", "window", `${guard}\nreturn true;`) as (
      event: { source: object; origin: string },
      parent: object,
      window: { location: { origin: string } },
    ) => boolean | undefined,
  ),
);

test("all three preview message listeners have sender guards", () => {
  expect(guards).toHaveLength(3);
});

test("all preview listeners reject unauthorized parent origins", () => {
  for (const guard of guards) {
    for (const origin of ["https://attacker.example", "null", "https://lovable.dev.attacker.example", "http://lovable.dev", "https://untrusted.lovable.app"]) {
      expect(guard({ source: parentWindow, origin }, parentWindow, { location: { origin: "http://localhost:8080" } })).toBeUndefined();
    }
  }
});

test("all preview listeners preserve editor and same-origin messages", () => {
  for (const guard of guards) {
    for (const origin of ["https://lovable.dev", "https://www.lovable.dev", "http://localhost:8080"]) {
      expect(guard({ source: parentWindow, origin }, parentWindow, { location: { origin: "http://localhost:8080" } })).toBe(true);
    }
  }
});

test("trusted origins cannot bypass the parent-window requirement", () => {
  for (const guard of guards) {
    expect(guard({ source: {}, origin: "https://lovable.dev" }, parentWindow, { location: { origin: "http://localhost:8080" } })).toBeUndefined();
  }
});