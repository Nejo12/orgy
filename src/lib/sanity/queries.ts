import { groq } from "next-sanity";

// Get all products
export const productsQuery = groq`
  *[_type == "product" && status == "active"] | order(_createdAt desc) {
    _id,
    name,
    slug,
    "images": images[]{
      asset->{
        _id,
        url
      },
      alt
    },
    price,
    compareAtPrice,
    shortDescription,
    category->{
      _id,
      name,
      slug
    },
    variants,
    featured,
    status,
    tags
  }
`;

// Get single product by slug
export const productQuery = groq`
  *[_type == "product" && slug.current == $slug][0] {
    _id,
    name,
    slug,
    "images": images[]{
      asset->{
        _id,
        url
      },
      alt
    },
    price,
    compareAtPrice,
    shortDescription,
    description,
    category->{
      _id,
      name,
      slug
    },
    variants,
    featured,
    status,
    tags,
    seo,
    _createdAt,
    _updatedAt
  }
`;

// Get products by category
export const productsByCategoryQuery = groq`
  *[_type == "product" && status == "active" && category->slug.current == $category] | order(_createdAt desc) {
    _id,
    name,
    slug,
    "images": images[]{
      asset->{
        _id,
        url
      },
      alt
    },
    price,
    compareAtPrice,
    shortDescription,
    category->{
      _id,
      name,
      slug
    },
    variants,
    featured,
    status,
    tags
  }
`;

// Get featured products
export const featuredProductsQuery = groq`
  *[_type == "product" && status == "active" && featured == true] | order(_createdAt desc) [0...8] {
    _id,
    name,
    slug,
    "images": images[]{
      asset->{
        _id,
        url
      },
      alt
    },
    price,
    compareAtPrice,
    shortDescription,
    category->{
      _id,
      name,
      slug
    }
  }
`;

// Get all categories
export const categoriesQuery = groq`
  *[_type == "category"] | order(order asc) {
    _id,
    name,
    slug,
    description,
    "image": image{
      asset->{
        _id,
        url
      },
      alt
    },
    parent->{
      _id,
      name,
      slug
    },
    order
  }
`;

// Get single category by slug
export const categoryQuery = groq`
  *[_type == "category" && slug.current == $slug][0] {
    _id,
    name,
    slug,
    description,
    "image": image{
      asset->{
        _id,
        url
      },
      alt
    },
    parent->{
      _id,
      name,
      slug
    }
  }
`;

// Get homepage content
export const homepageQuery = groq`
  *[_type == "homepage"][0] {
    _id,
    "heroSlides": heroSlides[]{
      "image": image{
        asset->{
          _id,
          url
        }
      },
      title,
      subtitle,
      ctaText,
      ctaLink
    },
    "featuredCategories": featuredCategories[]->{
      _id,
      name,
      slug,
      "image": image{
        asset->{
          _id,
          url
        },
        alt
      }
    },
    "featuredProducts": featuredProducts[]->{
      _id,
      name,
      slug,
      "images": images[]{
        asset->{
          _id,
          url
        },
        alt
      },
      price,
      compareAtPrice,
      shortDescription,
      category->{
        _id,
        name,
        slug
      }
    },
    brandStory{
      title,
      content,
      "image": image{
        asset->{
          _id,
          url
        }
      },
      ctaText,
      ctaLink
    }
  }
`;

// Get site settings
export const settingsQuery = groq`
  *[_type == "settings"][0] {
    _id,
    siteName,
    "logo": logo{
      asset->{
        _id,
        url
      }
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
  *[_type == "product" && status == "active" && (
    name match $searchTerm ||
    shortDescription match $searchTerm ||
    $searchTerm in tags
  )] | order(_createdAt desc) {
    _id,
    name,
    slug,
    "images": images[]{
      asset->{
        _id,
        url
      },
      alt
    },
    price,
    compareAtPrice,
    shortDescription,
    category->{
      _id,
      name,
      slug
    }
  }
`;

// Get related products (same category, exclude current product)
export const relatedProductsQuery = groq`
  *[_type == "product" && status == "active" && category._ref == $categoryId && _id != $productId] | order(_createdAt desc) [0...4] {
    _id,
    name,
    slug,
    "images": images[]{
      asset->{
        _id,
        url
      },
      alt
    },
    price,
    compareAtPrice,
    shortDescription
  }
`;
