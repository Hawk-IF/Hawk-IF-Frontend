import { z } from "zod";

export const SectionsFiltersSchema = z.object({
  search: z.string(),
  campuses_id: z.string().array(),
});

export type SectionsFiltersInput = z.input<typeof SectionsFiltersSchema>;
export type SectionsFiltersOutput = z.output<typeof SectionsFiltersSchema>;
