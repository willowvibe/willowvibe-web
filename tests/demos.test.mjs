import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { DEMOS } from "../src/lib/demos.ts";
import { PRODUCTS } from "../src/lib/products.ts";

for (const demo of DEMOS) {
  test(`${demo.slug} tour is complete`, () => {
    assert.ok(demo.steps.length >= 2);
    assert.equal(demo.steps.at(-1).tap, undefined, "the last step has nowhere to go");
    for (const step of demo.steps) {
      assert.ok(existsSync(new URL(`../public${step.image}`, import.meta.url)), `missing ${step.image}`);
      for (const field of ["title", "caption", "alt"]) {
        assert.ok(step[field].trim(), `${step.image} has no ${field}`);
      }
      if (step.tap) {
        const { x, y, w, h, label } = step.tap;
        assert.ok(label && w > 0 && h > 0 && x >= 0 && y >= 0, step.image);
        assert.ok(x + w <= 100.5 && y + h <= 100.5, `${step.image} tap area leaves the screen`);
      }
    }
  });
}

test("every product page has a tour, and every tour a page", () => {
  const pages = PRODUCTS.flatMap((product) => product.slug ?? []);
  assert.deepEqual(pages.sort(), DEMOS.map((demo) => demo.slug).sort());
});
