import type { Product } from "../products";

// Source is the public product listing used for identification, never a tracking link.
export type Find = Pick<
  Product,
  | "asin"
  | "name"
  | "description"
  | "longDescription"
  | "highlights"
  | "considerations"
  | "bestFor"
  | "tags"
> & {
  slot: string;
  source: string;
  amazonUrl?: string;
  published?: boolean;
  image?: string;
};
