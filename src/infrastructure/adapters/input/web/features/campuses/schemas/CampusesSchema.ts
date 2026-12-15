import { z } from "zod";

export const CampusesFiltersSchema = z.object({
  institution_id: z.string(),
});

export type CampusesFiltersInput = z.input<typeof CampusesFiltersSchema>;
export type CampusesFiltersOutput = z.output<typeof CampusesFiltersSchema>;
