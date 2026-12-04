import { type SchemaTypeDefinition } from "sanity";
import { treatmentType } from "./treatment";
import { blogType } from "./BlogPost";
import { FAQType } from "./FAQs";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [treatmentType, blogType, FAQType],
};
