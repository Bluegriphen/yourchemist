import { defineField, defineType } from "sanity";

export const FAQType = defineType({
    name:'faqs',
    title:'FAQs',
    type:'document',
    fields:[
        defineField({
            name:"question",
            title:"Question",
            type:'string',
            validation:(Rule) => Rule.required(),
        }),
        defineField({
            name:"answer",
            type:'string',
            title:'Answer',
        })
    ]
})