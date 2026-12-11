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


export const TREATMENT_QUERY = defineQuery(`
  *[_type == "treatment"] | order(_createdAt asc){
  _id,
  title,
"img": img.asset->url,
  links[]{
    _key,
    label,
    href,
    slug {
      current
    }
  }
}

  `)


  export const SERVICE_QUERY = defineQuery(`
    *[_type == "service"]{
    _id,
  authorName,
  authorRole,
  desription,
  "avtar": avtar.asset->url

}
  `)
