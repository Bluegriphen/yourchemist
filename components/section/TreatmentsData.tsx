import { cacheLife } from "next/cache";
import { client } from "@/sanity/lib/client";
import { TREATMENT_QUERY } from "@/sanity/lib/queries";
import type { Treatment } from "@/lib/types";
import TreatmentsSection from "./TreatmentsSection";

export default async function TreatmentsData() {
  "use cache";
  cacheLife("hours");

  const treatments = await client.fetch<Treatment[]>(TREATMENT_QUERY);
  return <TreatmentsSection treatments={treatments} />;
}
