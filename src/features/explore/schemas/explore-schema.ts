import { z } from "zod";

export const exploreSchema = z.object({
  name: z.string().min(1, "Name is required"),
});

export type ExploreFormData = z.infer<typeof exploreSchema>;
