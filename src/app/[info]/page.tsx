import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { seo } from "@/lib/seo";
import { Intro } from "@/components/editorial";

const contact = <a href={`mailto:${site.email}`}>{site.email}</a>;
const pages = [
  {
    slug: "about",
    title: "About The Find Vault",
    description: "A collection of practical, stylish things that make everyday life a little better.",
    body: (
      <>
        <h2>Start with the everyday</h2>
        <p>
          A desk that disappears at dinnertime. A shared bathroom down the hall. A suitcase that needs to
          work for a week. The Find Vault starts with ordinary situations like these and looks for things
          that fit.
        </p>
        <h2>How we choose finds</h2>
        <p>
          Each selection starts with a specific use. We consider how much space it needs, what it might
          replace, how it looks alongside other pieces and what a shopper should check before buying.
          Practicality, versatility and value matter more than novelty.
        </p>
        <p>
          Our <Link href="/guides">buying guides</Link> explain the trade-offs behind a choice. Sometimes
          the best solution is to rearrange what you already own or leave something off your list.
        </p>
        <h2>Editorial principles</h2>
        <p>
          Being featured here is not a claim of hands-on testing. We don’t invent reviews, star ratings
          or discounts. Editorial scenes illustrate ideas and may include generated imagery. Check the
          exact item on the retailer’s page.
        </p>
        <p>
          Some links earn a commission. Paid placements, if any, are labeled separately from editorial
          selections. Read our <Link href="/affiliate-disclosure">affiliate disclosure</Link> or{" "}
          <Link href="/contact">get in touch</Link> with a correction.
        </p>
      </>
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
    description: site.disclosure,
    body: (
      <>
        <h2>How affiliate links work</h2>
        <p>
          The Find Vault participates in the Amazon Associates Program. When you follow a “View on
          Amazon” link and make a qualifying purchase, we may receive a commission at no extra cost to
          you.
        </p>
        <p>
          The link takes you directly to Amazon in a new tab. Amazon handles pricing, availability,
          payment, delivery and returns under its own terms. Confirm the variant and current details
          there before deciding.
        </p>
        <h2>Editorial choices</h2>
        <p>
          Affiliate links are a way to earn revenue from editorial recommendations. A commission does not
          mean a brand paid for a feature. Any sponsored placement will be explicitly identified as such.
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
          When you visit Amazon through an affiliate link, Amazon may use cookies or other identifiers to
          attribute purchases and report commissions. Pinterest sharing sends the page URL, image URL and
          description to Pinterest when you follow the link. Their privacy policies apply on their sites.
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
          We may earn commissions through links as described in our{" "}
          <Link href="/affiliate-disclosure">affiliate disclosure</Link>. We do not control third-party
          sites or their content.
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
const lookup = (slug: string) => pages.find((p) => p.slug === slug) ?? notFound();
export const dynamicParams = false;
export const generateStaticParams = () => pages.map(({ slug }) => ({ info: slug }));
export async function generateMetadata({ params }: Props) {
  const p = lookup((await params).info);
  return seo(`/${p.slug}`, p.title, p.description);
}
export default async function Information({ params }: Props) {
  const p = lookup((await params).info);
  return (
    <article className="wrap pb-16">
      <Intro title={p.title} description={p.description} />
      <div className="article-copy">{p.body}</div>
    </article>
  );
}
