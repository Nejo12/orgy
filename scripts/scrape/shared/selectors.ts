import type { Selectors } from "./types";

// Placeholder selector map for Commit A foundation.
// Commit B will validate these selectors against live pages.
export const STREETSHOP_SELECTORS: Selectors = {
  listing: {
    productCards: "[data-product-card], .product, li.product",
    productLinks: "a[href*='/produkt/'], a[href*='/product/']",
    title: ".product-title, .woocommerce-loop-product__title, h2",
    price: ".price, .woocommerce-Price-amount",
    nextPageLink: "a.next, .pagination a[rel='next']",
  },
  product: {
    title: "h1.product_title, h1.entry-title, h1",
    shortDescription: ".woocommerce-product-details__short-description, .short-description",
    description: "#tab-description, .product-description, .entry-content",
    price: ".summary .price, .product .price",
    compareAtPrice: ".summary .price del .amount, .price del",
    imageUrls: ".woocommerce-product-gallery img, .product-images img",
    category: ".posted_in a, .product_meta .category a",
    tags: ".tagged_as a, .product_meta .tags a",
    variantRows: "form.variations_form .variations tr, .product-variants tr",
  },
};

export function getSelectors(): Selectors {
  return STREETSHOP_SELECTORS;
}
