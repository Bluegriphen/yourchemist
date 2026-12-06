import { defineQuery } from "next-sanity";

export const BLOG_QUERY = defineQuery(`
    *[_type == 'blog']{
        _id,
        title,
        "slug": slug.current,
        category,
        author,
        publishedAt,
        mainImage{
        alt,
        asset
        }
    }
    `)


export const FAQ_QUERY = defineQuery(`
    *[_type == "faqs"]{
  id,
  question,
  answer
}`)


export const STATUS_QUERY = defineQuery(`
    *[_type == "status"]| order(order asc){
  label, 
  value,
  order
}`)

export const PRODUCTS_QUERY = defineQuery(`
  *[_type == "product"] | order(_createdAt desc) {
    "id": _id,
    name,
    "slug": slug.current,
    description,
    "image": image.asset->url,
    prescriptionOnly,
    saveAmount,
    reviewCount,
    price,
    originalPrice,
    "unitInfo": unitPrice
  }
`)
