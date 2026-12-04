import { type SchemaTypeDefinition } from "sanity";
import { treatmentType } from "./treatment";
import { blogType } from "./BlogPost";
import { FAQType } from "./FAQs";
import { StatusType } from "./Status";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [treatmentType, blogType, FAQType, StatusType],
};
