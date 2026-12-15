import { z } from "zod";

export const DevicesFiltersSchema = z.object({
  search: z.string(),
  rooms_id: z.string().array(),
});

export type DevicesFiltersInput = z.input<typeof DevicesFiltersSchema>;
export type DevicesFiltersOutput = z.output<typeof DevicesFiltersSchema>;
