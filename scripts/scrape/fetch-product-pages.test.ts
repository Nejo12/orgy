import { describe, expect, it } from "vitest";
import { extractRawProductData } from "./fetch-product-pages";

describe("extractRawProductData", () => {
  it("extracts product fields from JSON-LD and HTML", () => {
    const html = `
      <html>
        <head>
          <meta property="og:title" content="Alpha Shirt OG" />
          <script type="application/ld+json">
            {
              "@context": "https://schema.org",
              "@type": "Product",
              "name": "Alpha Shirt",
              "url": "https://streetshop.at/produkt/alpha-shirt/",
              "description": "Alpha description",
              "sku": "KO-ALPHA-001",
              "brand": { "@type": "Brand", "name": "KO Music" },
              "image": [
                "https://streetshop.at/wp-content/uploads/alpha-1.jpg",
                "https://streetshop.at/wp-content/uploads/alpha-2.jpg"
              ],
              "offers": {
                "@type": "Offer",
                "price": "39.90",
                "priceCurrency": "EUR",
                "availability": "https://schema.org/InStock"
              }
            }
          </script>
          <script type="application/ld+json">
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home" },
                { "@type": "ListItem", "position": 2, "name": "Bekleidung" }
              ]
            }
          </script>
        </head>
        <body>
          <h1>Alpha Shirt Visible</h1>
          <p class="price"><del>49,90 €</del><ins>39,90 €</ins></p>
          <div id="tab-description"><p>Detailed <strong>description</strong>.</p></div>
          <select name="attribute_pa_size">
            <option>Choose an option</option>
            <option>S</option>
            <option>M</option>
          </select>
          <img src="/wp-content/uploads/alpha-3.jpg" />
        </body>
      </html>
    `;

    const product = extractRawProductData(html, "https://streetshop.at/produkt/alpha-shirt/");

    expect(product.title).toBe("Alpha Shirt");
    expect(product.slug).toBe("alpha-shirt");
    expect(product.priceText).toBe("39.90 EUR");
    expect(product.compareAtPriceText).toBe("49,90 €");
    expect(product.descriptionText).toBe("Detailed description.");
    expect(product.descriptionHtml).toContain("Detailed");
    expect(product.imageUrls).toEqual([
      "https://streetshop.at/wp-content/uploads/alpha-1.jpg",
      "https://streetshop.at/wp-content/uploads/alpha-2.jpg",
      "https://streetshop.at/wp-content/uploads/alpha-3.jpg",
    ]);
    expect(product.images).toEqual([
      "https://streetshop.at/wp-content/uploads/alpha-1.jpg",
      "https://streetshop.at/wp-content/uploads/alpha-2.jpg",
      "https://streetshop.at/wp-content/uploads/alpha-3.jpg",
    ]);
    expect(product.categoryBreadcrumbs).toEqual(["Bekleidung", "Home"]);
    expect(product.brand).toBe("KO Music");
    expect(product.manufacturer).toBe("KO Music");
    expect(product.sku).toBe("KO-ALPHA-001");
    expect(product.availabilityText).toBe("InStock");
    expect(product.variants).toEqual([
      { label: "size", value: "M" },
      { label: "size", value: "S" },
    ]);
  });

  it("falls back to visible HTML fields when JSON-LD is missing", () => {
    const html = `
      <html>
        <head>
          <meta property="og:title" content="Fallback Product" />
          <meta name="description" content="Fallback short description" />
        </head>
        <body>
          <nav class="woocommerce-breadcrumb">
            <a href="/">Home</a>
            <a href="/produkt-kategorie/musik/">Musik</a>
          </nav>
          <h1>Fallback Product H1</h1>
          <span class="price">24,99 €</span>
          <span class="sku_wrapper">SKU: F-123</span>
          <p>Verfügbar</p>
        </body>
      </html>
    `;

    const product = extractRawProductData(html, "https://streetshop.at/produkt/fallback-product/");

    expect(product.title).toBe("Fallback Product");
    expect(product.slug).toBe("fallback-product");
    expect(product.priceText).toBe("24,99 €");
    expect(product.descriptionText).toBe("Fallback short description");
    expect(product.categoryBreadcrumbs).toEqual(["Home", "Musik"]);
    expect(product.sku).toBe("F-123");
    expect(product.availabilityText).toBe("Verfügbar");
    expect(product.images).toBeUndefined();
  });

  it("extracts Shopware product gallery images from data-img attributes and itemprop image tags", () => {
    const html = `
      <html>
        <head>
          <meta property="og:image" content="https://streetshop.at/media/image/11/22/33/product-original.jpg" />
          <meta itemprop="image" content="https://streetshop.at/media/image/bc/24/8b/streetshop-logo.png" />
          <meta itemprop="image" content="https://streetshop.at/media/image/44/55/66/product-alt.jpg" />
        </head>
        <body>
          <div class="product--image-container image-slider product--image-zoom" data-image-gallery="true">
            <span class="image--element"
              data-img-original="https://streetshop.at/media/image/11/22/33/product-original.jpg"
              data-img-large="https://streetshop.at/media/image/aa/bb/cc/product-large.jpg">
              <img srcset="https://streetshop.at/media/image/dd/ee/ff/product-600.jpg, https://streetshop.at/media/image/dd/ee/ff/product-600@2x.jpg 2x" itemprop="image" />
            </span>
            <span class="image--element"
              data-img-original="https://streetshop.at/media/image/44/55/66/product-alt.jpg"
              data-img-large="https://streetshop.at/media/image/77/88/99/product-alt-large.jpg">
            </span>
          </div>
        </body>
      </html>
    `;

    const product = extractRawProductData(html, "https://streetshop.at/produkt/sample-product/");

    expect(product.images).toEqual([
      "https://streetshop.at/media/image/11/22/33/product-original.jpg",
      "https://streetshop.at/media/image/44/55/66/product-alt.jpg",
      "https://streetshop.at/media/image/77/88/99/product-alt-large.jpg",
      "https://streetshop.at/media/image/aa/bb/cc/product-large.jpg",
      "https://streetshop.at/media/image/dd/ee/ff/product-600.jpg",
    ]);
    expect(product.imageUrls).toEqual(product.images);
    expect(product.images).not.toContain("https://streetshop.at/media/image/bc/24/8b/streetshop-logo.png");
  });
});
