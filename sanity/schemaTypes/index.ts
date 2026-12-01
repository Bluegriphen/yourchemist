import { type SchemaTypeDefinition } from "sanity";
import { treatmentType } from "./treatment";
import { blogType } from "./BlogPost";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [treatmentType, blogType],
};
