import { toAbsoluteUrl } from "./normalize";
import type { CategorySeed, Selectors } from "./types";

export const STREETSHOP_SELECTORS: Selectors = {
  categories: {
    defaultSeeds: [
      {
        id: "bekleidung",
        slug: "bekleidung",
        path: "/bekleidung/",
        label: "Bekleidung",
      },
      {
        id: "caps",
        slug: "caps",
        path: "/caps-muetzen/",
        label: "Caps & Muetzen",
      },
      {
        id: "musik",
        slug: "musik",
        path: "/musik/",
        label: "Musik",
      },
      {
        id: "filme",
        slug: "filme",
        path: "/filme/",
        label: "Filme",
      },
      {
        id: "accessoires",
        slug: "accessoires",
        path: "/accessoires/",
        label: "Accessoires",
      },
    ],
  },
  listing: {
    productPathHints: ["/produkt/", "/product/"],
    categoryPathHints: [
      "/produkt-kategorie/",
      "/category/",
      "/bekleidung/",
      "/caps-muetzen/",
      "/musik/",
      "/filme/",
      "/accessoires/",
    ],
    excludedPathHints: ["/warenkorb", "/checkout", "/konto", "/my-account", "/cart"],
    paginationPathHints: ["/page/", "?page=", "?p="],
    labelRegexes: [
      "<h1[^>]*>([\\s\\S]*?)</h1>",
      "<meta[^>]*property=[\"']og:title[\"'][^>]*content=[\"']([^\"']+)[\"']",
      '<title[^>]*>([\\s\\S]*?)</title>',
    ],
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

const ANCHOR_HREF_REGEX = /<a\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>/gi;

export function getSelectors(): Selectors {
  return STREETSHOP_SELECTORS;
}

export function getDefaultCategorySeeds(baseUrl: string): CategorySeed[] {
  return STREETSHOP_SELECTORS.categories.defaultSeeds.map((seed) => ({
    id: seed.id,
    slug: seed.slug,
    label: seed.label,
    url: toAbsoluteUrl(baseUrl, seed.path),
  }));
}

export function extractAnchorHrefs(html: string): string[] {
  const hrefs: string[] = [];
  let match: RegExpExecArray | null;

  while ((match = ANCHOR_HREF_REGEX.exec(html)) !== null) {
    if (match[1]) {
      hrefs.push(match[1].trim());
    }
  }

  return hrefs;
}

export function extractCategoryLabel(html: string): string | undefined {
  for (const pattern of STREETSHOP_SELECTORS.listing.labelRegexes) {
    const regex = new RegExp(pattern, "i");
    const match = html.match(regex);
    if (!match || !match[1]) {
      continue;
    }

    const label = match[1]
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim();

    if (label) {
      return label;
    }
  }

  return undefined;
}

export function isLikelyProductPath(pathname: string): boolean {
  const lowerPath = pathname.toLowerCase();
  return STREETSHOP_SELECTORS.listing.productPathHints.some((hint) => lowerPath.includes(hint));
}

export function isLikelyCategoryPath(pathname: string): boolean {
  const lowerPath = pathname.toLowerCase();
  return STREETSHOP_SELECTORS.listing.categoryPathHints.some((hint) => lowerPath.includes(hint));
}

export function isExcludedPath(pathname: string): boolean {
  const lowerPath = pathname.toLowerCase();
  return STREETSHOP_SELECTORS.listing.excludedPathHints.some((hint) => lowerPath.includes(hint));
}

export function isLikelyPaginationUrl(url: URL): boolean {
  const full = `${url.pathname}${url.search}`.toLowerCase();
  return STREETSHOP_SELECTORS.listing.paginationPathHints.some((hint) => full.includes(hint));
}
