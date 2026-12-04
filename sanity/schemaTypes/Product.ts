import { defineField, defineType } from "sanity";

export {} from "sanity";

export const ProductType = defineType({
    name:'product',
    title:'Product',
    type:'document',
    fields:[
        defineField({
            name:"name",
            title:"Product Name",
            type:'string',
            validation:(Rule) => Rule.required(),
        }),
        defineField({
            name:'slug',
            title:'Slug',
            type:'slug',
             
            options:{
                source:'name',
                maxLength:96,
            },
            validation:(Rule) => Rule.required(),
        }),
        defineField({
            name:"description",
            title:"Short Description",
            type:"string",
            validation:(Rule) =>Rule.required(),
        }),
        defineField({
            name:"image",
            title:"Product Image",
            type:'image',
            options:{
                hotspot:true,
            },
            validation:(Rule) => Rule.required(), 
        }),
        defineField({
            name:"prescriptionOnly",
            title:"PrescriptionOnly",
            type:"boolean",
            initialValue:false,
        }),
        defineField({
            name:"saveAmount",
            title:"Save Badge Text",
            type:"string",
        }),
        defineField({
            name:"reviewCount",
            title:"Review Count",
            type:"number",
            initialValue:0,
            validation:(Rule) => Rule.required(),
        }),
        defineField({
            name:"price",
            title:"Current Price (£)",
            type:"number",
            validation:(Rule) => Rule.required().min(0),
        }),
        defineField({
            name:"originalPrice",
            title:"Original Price (£)",
            type:"number",
            validation:(Rule) => Rule.required(),
        }),
        defineField({
            name:"unitPrice",
            title:"Unit Price",
            type:'string',
            validation:(Rule) => Rule.required(),
        }),
        defineField({
            name:'seo',
            type:'seoFields',
            title:'SEO & Social',
        })
    ]
})