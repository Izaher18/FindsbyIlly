import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { productSchema } from "@/lib/schema";
import { createProductClient } from "@/lib/supabase";

const mimeTypes: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
};

function fail(message: string) {
  console.error(message);
  process.exitCode = 1;
}

async function main() {
  const [command, file, ...extra] = process.argv.slice(2);
  if (!file || extra.length || (command !== "upload" && command !== "upsert")) {
    return fail("Usage: npx tsx scripts/editor.ts upload <photo> | upsert <product.json>");
  }

  const client = createProductClient();
  const email = process.env.SUPABASE_EDITOR_EMAIL;
  const password = process.env.SUPABASE_EDITOR_PASSWORD;
  if (!client || !email || !password) {
    return fail(
      "Set SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SUPABASE_EDITOR_EMAIL and SUPABASE_EDITOR_PASSWORD.",
    );
  }

  const bytes = await readFile(file);
  const extension = extname(file).toLowerCase();
  const contentType = mimeTypes[extension];
  if (command === "upload" && (!contentType || !bytes.length || bytes.length > 5 * 1024 * 1024)) {
    return fail("Use a JPEG, PNG, WebP or AVIF photo up to 5 MiB.");
  }
  const product =
    command === "upsert" ? productSchema.strict().safeParse(JSON.parse(bytes.toString("utf8"))) : null;
  if (product && !product.success) {
    const fields = product.error.issues.map((issue) => issue.path.join(".") || "root");
    return fail(`Invalid product fields: ${fields.join(", ")}`);
  }

  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error) return fail("Editor sign-in failed. Check credentials and email confirmation.");

  try {
    if (product) {
      const { error } = await client
        .from("products")
        .upsert({ id: product.data.id, product: product.data });
      if (error) return fail("Upsert failed. Check editor approval, migration and slug uniqueness.");
      console.log("Product saved. Rebuild the site to reflect publication changes.");
    } else {
      const bucket = client.storage.from("product-images");
      const { data, error } = await bucket.upload(`${randomUUID()}${extension}`, bytes, { contentType });
      if (error) return fail("Upload failed. Check editor approval and bucket settings.");
      console.log(bucket.getPublicUrl(data.path).data.publicUrl);
    }
  } finally {
    await client.auth.signOut({ scope: "local" });
  }
}

main().catch(() => fail("Editor failed. Check the input file, JSON syntax and Supabase connection."));
