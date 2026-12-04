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