import { seo } from "@/lib/seo";
import { Intro, CollectionGrid } from "@/components/editorial";

const description = "Explore finds together, from a compact dorm room to a better packed carry-on.";
export const metadata = seo(
  "/collections",
  "Curated Collections",
  description,
  "/images/apartment.webp",
);
export default function Collections() {
  return (
    <div className="wrap pb-20">
      <Intro title="Curated Collections" description={description} />
      <CollectionGrid />
    </div>
  );
}
