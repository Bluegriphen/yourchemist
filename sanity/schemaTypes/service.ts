import { defineField, defineType } from "sanity";

export const serviceType = defineType({
    name:'service',
    title:'Service',
    type:'document',
    fields:[
        defineField({
            name:'authorName',
            title:'Author Name',
            type:'string',
            validation:(Rule) => Rule.required(),
        }),
        defineField({
            name:'authorRole',
            title:"Author Role",
            type:'string',
            validation:(RUle) => RUle.required(),
        }),
        defineField({
            name:'desription',
            title:'Description',
            type:'string',
            validation:(Rule) => Rule.required(),
        }),
        defineField({
            name:'avtar',
            title:'Avtar',
            type:'image',
            options:{
                hotspot:true,
            },
            validation:(Rule) => Rule.required(),
        })
        
    ]
})