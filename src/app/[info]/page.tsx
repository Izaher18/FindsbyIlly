import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { hasAffiliateLinks } from "@/lib/content";
import { seo } from "@/lib/seo";
import { Intro } from "@/components/editorial";

const contact = <a href={`mailto:${site.email}`}>{site.email}</a>;
const pages = (affiliate: boolean) => [
  {
    slug: "about",
    title: "About The Find Vault",
    description: "We curate practical finds and buying guides for home, work, travel and everyday life.",
    body: (
      <div className="mt-6 text-sm leading-6 text-muted [&_a]:underline [&_a]:underline-offset-4">
        <details className="border-y border-line">
          <summary className="py-3 font-medium text-forest">How we choose our finds</summary>
          <p>
            We start with a specific need, like a work setup that packs away before dinner. We consider
            space, versatility, style and value. Our <Link href="/guides">buying guides</Link> explain
            the trade-offs, including when it makes sense to use what you already own.
          </p>
          <p className="mt-3 mb-4">
            A feature doesn’t imply hands-on testing. Our generated editorial illustrations show the type
            of item, not its exact appearance. Check the retailer’s photos before buying.
          </p>
        </details>
        <p className="mt-5">
          {affiliate
            ? "We may earn a commission from some links."
            : "We don’t earn commissions on these finds."}{" "}
          Read our <Link href="/affiliate-disclosure">affiliate disclosure</Link> or{" "}
          <Link href="/contact">contact us</Link>.
        </p>
      </div>
    ),
  },
  {
    slug: "contact",
    title: "Contact",
    description: "Questions, feedback or a correction? We’d like to hear from you.",
    body: (
      <>
        <h2>Get in touch</h2>
        <p>
          Email {contact}. If you’re writing about a find or a guide, include the page link and what
          you’d like us to look at.
        </p>
        <p>
          For orders, delivery, returns or refunds, please contact the retailer directly. We don’t have
          access to your purchase or payment details. Please don’t send those details by email.
        </p>
      </>
    ),
  },
  {
    slug: "affiliate-disclosure",
    title: "Affiliate Disclosure",
    description: affiliate ? site.disclosure : site.independentNotice,
    body: (
      <>
        <h2>How our links work</h2>
        <p>
          {affiliate
            ? "Some links on The Find Vault are Amazon Associates links. When you follow a link marked with a commission disclosure and make a qualifying purchase, we may receive a commission at no extra cost to you."
            : "Our “View on Amazon” links are ordinary product links. If we add affiliate links in the future, we’ll identify them near the relevant recommendations and update this page."}
        </p>
        <p>
          The link takes you directly to Amazon in a new tab. Amazon handles pricing, availability,
          payment, delivery and returns under its own terms. Confirm the variant and current details
          there before deciding.
        </p>
        <h2>Editorial choices</h2>
        <p>
          Product selections are editorial. Any paid placement will be labeled separately. The artwork
          illustrates shopping ideas and is not supplied by Amazon.
        </p>
        <p>For questions about a link or partnership, email {contact}.</p>
      </>
    ),
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description: "What happens to your information when you visit The Find Vault.",
    body: (
      <>
        <h2>Browsing and saved products</h2>
        <p>
          You can browse without an account. Saving a product stores its identifier in local storage on
          your browser. It stays there until you remove it or clear the site’s storage. It doesn’t sync
          across devices. If storage is blocked, your selections may only last during the current visit.
        </p>
        <p>
          Search runs in your browser. Shop filters can appear in the URL, so they may be stored in
          browser history or included when you share or reload a page. Avoid entering personal
          information in searches.
        </p>
        <h2>Hosting and measurement</h2>
        <p>
          Web hosting and image delivery providers process request information such as IP address,
          browser, requested URL and time to deliver pages, maintain reliability and investigate errors.
        </p>
        {site.analytics.googleId ? (
          <p>
            Google Analytics is configured to measure page views and interactions, including saves and
            outbound clicks. Google may use cookies and device identifiers. See{" "}
            <a href="https://policies.google.com/privacy">Google’s privacy policy</a>.
          </p>
        ) : (
          <p>Google Analytics is not enabled on this site.</p>
        )}
        <h2>Other sites and email</h2>
        <p>
          Amazon may use cookies or other identifiers when you follow a product link.{" "}
          {affiliate && "These may be used to attribute purchases and report commissions. "}
          Pinterest sharing sends the page URL, image URL and description to Pinterest when you follow
          the link. Their privacy policies apply on their sites.
        </p>
        <p>
          If you email us, we receive your address and what you include. We use this information to
          handle your request and keep correspondence as needed for follow-up or legal obligations.
        </p>
        <h2>Your choices</h2>
        <p>
          You can remove favorites, clear browser data, manage cookies through your browser or choose not
          to follow external links. For privacy questions and requests to access, correct or delete
          information, email {contact}.
        </p>
      </>
    ),
  },
  {
    slug: "terms",
    title: "Terms of Use",
    description: "Guidelines for using The Find Vault and following links to retailers.",
    body: (
      <>
        <h2>Using this publication</h2>
        <p>
          The Find Vault provides editorial information and inspiration for personal use. Consider your
          own needs and follow manufacturer instructions. Content is not a substitute for professional
          advice.
        </p>
        <h2>Retailers and links</h2>
        <p>
          We don’t sell or ship products. Product details can change, and images used for editorial
          inspiration may differ from actual items. Check current descriptions, costs, policies and
          safety information with the retailer. Your order is governed by the retailer’s terms.
        </p>
        <p>
          Our <Link href="/affiliate-disclosure">affiliate disclosure</Link> explains how we use shopping
          links. We do not control third-party sites or their content.
        </p>
        <h2>Content and availability</h2>
        <p>
          Please share links to our pages. Don’t republish material without permission unless applicable
          law allows it. Respect the rights of creators and don’t interfere with the site’s operation.
        </p>
        <p>
          We may update or remove content and cannot guarantee uninterrupted access or preservation of
          saved items. Nothing here limits rights or remedies that cannot be excluded by law.
        </p>
        <p>Contact {contact} with questions about these terms.</p>
      </>
    ),
  },
];
type Props = { params: Promise<{ info: string }> };
const lookup = async (slug: string) =>
  pages(await hasAffiliateLinks()).find((p) => p.slug === slug) ?? notFound();
export const dynamicParams = false;
export const generateStaticParams = () => pages(false).map(({ slug }) => ({ info: slug }));
export async function generateMetadata({ params }: Props) {
  const p = await lookup((await params).info);
  return seo(`/${p.slug}`, p.title, p.description);
}
export default async function Information({ params }: Props) {
  const p = await lookup((await params).info);
  if (p.slug === "about") {
    return (
      <article className="mx-auto max-w-xl px-6 py-14 sm:py-20">
        <h1 className="text-3xl">{p.title}</h1>
        <p className="mt-4">{p.description}</p>
        {p.body}
      </article>
    );
  }
  return (
    <article className="wrap pb-16">
      <Intro title={p.title} description={p.description} />
      <div className="article-copy">{p.body}</div>
    </article>
  );
}
