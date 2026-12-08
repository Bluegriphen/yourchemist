import { defineField, defineType } from "sanity";

export const treatmentType = defineType({
  name: "treatment",
  title: "Treatment",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    
    defineField({
      name: "img",
      title: "Main Image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
     defineField({
      name: "links",
      title: "Health Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Link Label",
              type: "string",
            }),

            defineField({
              name: "href",
              title: "Link URL",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
                        name:'slug',
                        title:'Slug',
                        type:'slug',
                         
                        options:{
                            source:'label',
                            maxLength:96,
                        },
                        validation:(Rule) => Rule.required(),
                    }),
          ],
        },
      ],
    }),
   

  ],
  
});
