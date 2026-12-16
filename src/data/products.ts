import type { z } from "zod";
import type { productSchema } from "@/lib/schema";

export type Product = z.infer<typeof productSchema>;

// Reviewed catalog only. Reserve 001–040 for the local demo; use permanent IDs.
// See README for the publication checklist and an example record.
export const products: Product[] = [];
