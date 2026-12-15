import { expect, test } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ProductGallery } from "../src/components/product/ProductGallery";

function renderGallery(gallery: string[]) {
  return renderToStaticMarkup(createElement(ProductGallery, {
    product: { name: "Test product", gallery },
  }));
}

test("hides the selector for a single photo", () => {
  const html = renderGallery(["/first.jpg"]);
  expect(html).toContain('src="/first.jpg"');
  expect(html).not.toContain('aria-label="Product images"');
  expect(html).not.toContain('aria-label="View image 1"');
});

test("ignores duplicate and empty photo URLs", () => {
  expect(renderGallery(["/first.jpg", "", "/first.jpg"])).not.toContain('aria-label="Product images"');
});

test("shows a selector for distinct photos", () => {
  const html = renderGallery(["/first.jpg", "/second.jpg"]);
  expect(html).toContain('aria-label="Product images"');
  expect(html).toContain('aria-label="View image 1"');
  expect(html).toContain('aria-label="View image 2"');
});
