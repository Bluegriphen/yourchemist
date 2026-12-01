import { defineField, defineType } from "sanity";

export const blogType = defineType({
    name:'blog',
    title:'Blog Post',
    type:'document',
    fields:[
        defineField({
            name:'title',
            title:'Title',
            type:'string',
            validation:(Rule) => Rule.required(),
        }),
        defineField({
            name:'slug',
            title:'Slug',
            type:'slug',
            options:{
                source:'title',
                maxLength:96,
            },
            validation:(Rule) => Rule.required(),
        }),
        defineField({
            name:'mainImage',
            title:'Cover Image',
            type:'image',
            options:{
                hotspot:true,
            },
            fields:[
                defineField({
                    name:'alt',
                    title:'Alt Text',
                    type:'string',
                    validation:(Rule) => Rule.required(),

                }),
            ],
            validation:(Rule) => Rule.required(),
        }),
        defineField({
            name:'category',
            title:'Category',
            type:'string',
            validation:(Rule) => Rule.required(),
            
        }
    ),
    defineField({
        name:'author',
        title:'Author Name',
        type:'string',
        initialValue:'Admin',
        validation:(Rule) => Rule.required(),
    }),
    defineField({
        name:'publishedAt',
        title:'Published Date',
        type:'datetime',
        initialValue:()=>new Date().toISOString(),
        validation:(Rule) => Rule.required(),
    }),
    defineField({
        name:'body',
        title:'Article Body',
        type:'array',
        of:[{type:'block'},{type:'image'}],
    }),
    defineField({
        name:'seo',
        type:'seoFields',
        title:'SEO & Social',

    }),
    ],
    preview:{
        select:{
            title:'title',
            subtitle:'category',
            media:'mainImage',
        }
    }
})