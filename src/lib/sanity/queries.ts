import { groq } from "next-sanity";

// Get all products
export const productsQuery = groq`
  *[_type == "product" && coalesce(status, "active") == "active"] | order(_createdAt desc) {
    "id": _id,
    name,
    "slug": slug.current,
    "images": coalesce(images, [])[]{
      "url": asset->url,
      "alt": alt
    },
    price,
    compareAtPrice,
    shortDescription,
    "category": category->{
      "id": _id,
      name,
      "slug": slug.current
    },
    "variants": coalesce(variants, [])[]{
      "id": coalesce(_key, sku),
      size,
      color,
      sku,
      stock,
      barcode
    },
    featured,
    status,
    "tags": coalesce(tags, [])
  }
`;

// Get single product by slug
export const productQuery = groq`
  *[_type == "product" && slug.current == $slug][0] {
    "id": _id,
    "name": coalesce(name, title),
    "slug": slug.current,
    "images": coalesce(images, [])[]{
      "url": coalesce(asset->url, sourceUrl),
      "alt": alt
    },
    price,
    compareAtPrice,
    shortDescription,
    "description": coalesce(pt::text(description), shortDescription, ""),
    "category": category->{
      "id": _id,
      name,
      "slug": slug.current
    },
    "variants": coalesce(variants, [])[]{
      "id": coalesce(_key, sku),
      size,
      color,
      sku,
      stock,
      barcode
    },
    featured,
    "status": coalesce(status, "active"),
    "tags": coalesce(tags, []),
    seo,
    "createdAt": _createdAt,
    "updatedAt": _updatedAt
  }
`;

// Get products by category
export const productsByCategoryQuery = groq`
  *[_type == "product" && coalesce(status, "active") == "active" && category->slug.current == $category] | order(_createdAt desc) {
    "id": _id,
    name,
    "slug": slug.current,
    "images": coalesce(images, [])[]{
      "url": asset->url,
      "alt": alt
    },
    price,
    compareAtPrice,
    shortDescription,
    "category": category->{
      "id": _id,
      name,
      "slug": slug.current
    },
    "variants": coalesce(variants, [])[]{
      "id": coalesce(_key, sku),
      size,
      color,
      sku,
      stock,
      barcode
    },
    featured,
    status,
    "tags": coalesce(tags, [])
  }
`;

// Get featured products
export const featuredProductsQuery = groq`
  *[_type == "product" && coalesce(status, "active") == "active" && featured == true] | order(_createdAt desc) [0...8] {
    "id": _id,
    name,
    "slug": slug.current,
    "images": coalesce(images, [])[]{
      "url": asset->url,
      "alt": alt
    },
    price,
    compareAtPrice,
    shortDescription,
    "category": category->{
      "id": _id,
      name,
      "slug": slug.current
    }
  }
`;

// Get all categories
export const categoriesQuery = groq`
  *[_type == "category"] | order(order asc) {
    "id": _id,
    name,
    "slug": slug.current,
    description,
    "image": image{
      "url": asset->url,
      "alt": alt
    },
    "parent": parent->{
      "id": _id,
      name,
      "slug": slug.current
    },
    order
  }
`;

// Get single category by slug
export const categoryQuery = groq`
  *[_type == "category" && slug.current == $slug][0] {
    "id": _id,
    name,
    "slug": slug.current,
    description,
    "image": image{
      "url": asset->url,
      "alt": alt
    },
    "parent": parent->{
      "id": _id,
      name,
      "slug": slug.current
    }
  }
`;

// Get homepage content
export const homepageQuery = groq`
  *[_type == "homepage"][0] {
    "id": _id,
    "heroSlides": coalesce(heroSlides, [])[]{
      "image": image{
        "url": asset->url,
        "alt": alt
      },
      title,
      subtitle,
      ctaText,
      ctaLink
    },
    "featuredCategories": coalesce(featuredCategories, [])[]->{
      "id": _id,
      name,
      "slug": slug.current,
      "image": image{
        "url": asset->url,
        "alt": alt
      }
    },
    "featuredProducts": coalesce(featuredProducts, [])[]->{
      "id": _id,
      name,
      "slug": slug.current,
      "images": coalesce(images, [])[]{
        "url": asset->url,
        "alt": alt
      },
      price,
      compareAtPrice,
      shortDescription,
      "category": category->{
        "id": _id,
        name,
        "slug": slug.current
      }
    },
    brandStory{
      title,
      "content": coalesce(pt::text(content), ""),
      "image": image{
        "url": asset->url,
      "alt": alt
      },
      ctaText,
      ctaLink
    },
    demoHero{
      eyebrow,
      headline,
      supportingCopy,
      microCopy,
      "actions": coalesce(actions, [])[]{
        label,
        href,
        variant
      },
      "highlights": coalesce(highlights, [])[]{
        label,
        value
      },
      "featureCards": coalesce(featureCards, [])[]{
        title,
        subtitle,
        accent
      }
    },
    featuredReleaseSection{
      id,
      sectionLabel,
      title,
      format,
      releaseNote,
      supportingCopy,
      artwork{
        alt,
        stamp,
        placeholderTitle,
        placeholderSubtitle
      },
      "actions": coalesce(actions, [])[]{
        label,
        href,
        variant
      }
    },
    upcomingShowsSection{
      sectionLabel,
      heading,
      supportingCopy,
      scheduleNote,
      "items": coalesce(items, [])[]{
        id,
        date{
          iso,
          day,
          month,
          weekday
        },
        city,
        venue,
        support,
        cta{
          label,
          href,
          kind,
          tone
        }
      }
    },
    socialSection{
      sectionLabel,
      heading,
      supportingCopy,
      "actions": coalesce(actions, [])[]{
        label,
        href,
        variant
      }
    }
  }
`;

// Get site settings
export const settingsQuery = groq`
  *[_type == "settings"][0] {
    "id": _id,
    siteName,
    "logo": logo{
      "url": asset->url
    },
    announcementBar{
      enabled,
      text,
      backgroundColor
    },
    contactInfo,
    socialMedia,
    newsletter
  }
`;

// Search products
export const searchProductsQuery = groq`
  *[_type == "product" && coalesce(status, "active") == "active" && (
    name match $searchTerm ||
    shortDescription match $searchTerm ||
    $searchTerm in coalesce(tags, [])
  )] | order(_createdAt desc) {
    "id": _id,
    name,
    "slug": slug.current,
    "images": coalesce(images, [])[]{
      "url": asset->url,
      "alt": alt
    },
    price,
    compareAtPrice,
    shortDescription,
    "category": category->{
      "id": _id,
      name,
      "slug": slug.current
    }
  }
`;

// Get related products (same category, exclude current product)
export const relatedProductsQuery = groq`
  *[_type == "product" && coalesce(status, "active") == "active" && category._ref == $categoryId && _id != $productId] | order(_createdAt desc) [0...4] {
    "id": _id,
    name,
    "slug": slug.current,
    "images": coalesce(images, [])[]{
      "url": asset->url,
      "alt": alt
    },
    price,
    compareAtPrice,
    shortDescription
  }
`;
