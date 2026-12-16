import { getArticles } from "@/lib/content";
import { seo } from "@/lib/seo";
import { Intro, Guides, SectionTitle } from "@/components/editorial";
import { Photo } from "@/components/ui/photo";
import { categoryFor, cover } from "@/data/categories";
import Link from "next/link";

const notes = [
  {
    category: "desk-setups",
    title: "Will a laptop stand fit your desk?",
    tip: "Put your keyboard where your hands naturally rest and open a notebook beside it. Measure the space left behind the keyboard. Compare that depth with the stand’s base and the space a plugged-in charging cable needs. If the laptop would hang over the back, a lower riser may be a better fit.",
  },
  {
    category: "travel-essentials",
    title: "Choose cubes around the suitcase",
    tip: "Measure between the wheel housings and handle rails inside your case. Sketch the footprints of two smaller packing cubes on a sheet of paper and try them side by side. Leave a narrow lane for shoes or a wash bag. A big matching set offers little value if only one piece fits.",
  },
  {
    category: "kitchen-dining",
    title: "Size a cutting board for cleanup",
    tip: "Cut a piece of cardboard to the board’s listed dimensions. Put it on the counter, then try rotating it in the sink and standing it up to dry. If the faucet gets in the way or the board blocks the only outlet, go down a size even if you have room to chop.",
  },
  {
    category: "home-living",
    title: "What belongs in an open basket?",
    tip: "Gather the things you reach for every evening and try storing them in an open box for a week. If you keep digging for small items, pick a shallow tray. If blankets spill over the sides, look at the basket’s opening and base separately. A tapered basket can hold less than its rim suggests.",
  },
  {
    category: "tech-gadgets",
    title: "Match a cable to the job",
    tip: "Start with the two ports you need to connect, then decide whether you need charging, file transfer or video. A USB-C plug alone doesn’t tell you which tasks a cable supports. Check the device requirements against the cable and charger before buying a longer replacement.",
  },
  {
    category: "college-essentials",
    title: "Plan the walk to the laundry room",
    tip: "A tall hamper works beside a wardrobe but can be awkward on stairs. Load a bag with a typical wash and see whether you can open doors while carrying it. For a long walk, prioritize comfortable handles and a manageable load over a larger capacity.",
  },
];

const description =
  "Practical advice on what to look for, where to save space and when to skip a purchase.";
export const metadata = seo("/guides", "Buying Guides", description, "/images/desk-setups.webp");
export default function BuyingGuides() {
  const articles = getArticles();
  return (
    <div className="wrap pb-20">
      <Intro title="Buying Guides" description={description} />
      {articles.length > 0 && <Guides articles={articles} />}
      <section className="mt-14">
        <SectionTitle title="Before You Buy" />
        <div className="editorial-grid">
          {notes.map(({ category, title, tip }) => {
            const path = `/categories/${category}`;
            const c = categoryFor(category)!;
            return (
              <article key={category}>
                <Photo
                  data={{ path, title, image: cover(category), description: tip }}
                  alt={c.alt}
                  className="aspect-[1.65]"
                  sizes="(max-width:640px) 90vw, (max-width:1000px) 45vw, 30vw"
                />
                <h3>{title}</h3>
                <p className="mt-3 text-sm text-muted">{tip}</p>
                <Link className="text-link mt-4 text-forest" href={path}>
                  Explore {c.name}
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
