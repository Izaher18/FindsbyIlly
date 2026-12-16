import { createClient } from "@supabase/supabase-js";

// Always create a fresh client: the editor's session must never reach a build.
export function createProductClient() {
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url || !key) return null;

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

export async function remoteProducts(): Promise<unknown[]> {
  const client = createProductClient();
  if (!client) return [];

  const products: unknown[] = [];
  const pageSize = 500;
  while (true) {
    const { data, error, count } = await client
      .from("products")
      .select("product", { count: "exact" })
      .eq("published", true)
      .order("id")
      .range(products.length, products.length + pageSize - 1);

    if (error) throw new Error("Failed to load published Supabase products.");
    products.push(...data.map((row) => row.product));
    // The project's API row limit can be lower than the requested page size.
    if (!data.length || (count !== null && products.length >= count)) return products;
  }
}
