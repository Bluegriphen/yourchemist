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