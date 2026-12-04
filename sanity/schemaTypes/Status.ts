import { defineField, defineType } from "sanity";

export const StatusType = defineType({
    name:'status',
    title:'Status',
    type:'document',
    fields:[
        defineField({
            name:'value',
            title:"Value",
            type:'string',

        }),
        defineField({
            name:'label',
            title:"Label",
            type:"string"

        }),
        defineField({
            name:"order",
            type:"number",
            initialValue:1,
        })
    ]

})