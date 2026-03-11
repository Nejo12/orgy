// @vitest-environment node

import { describe, expect, it } from "vitest";
import { createElement } from "react";
import ProductFilters from "./ProductFilters";

const { renderToString } = require("react-dom/server") as {
  renderToString: (element: ReturnType<typeof createElement>) => string;
};

describe("ProductFilters SSR", () => {
  it("renders without accessing window at render time", () => {
    expect(() => renderToString(createElement(ProductFilters))).not.toThrow();
  });
});
