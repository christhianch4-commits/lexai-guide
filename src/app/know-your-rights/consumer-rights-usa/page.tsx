import type { Metadata } from "next";
import Link from "next/link";
import ArticleHeader from "@/components/article/ArticleHeader";
import TableOfContents from "@/components/article/TableOfContents";
import RelatedArticles from "@/components/article/RelatedArticles";
import VerdictBox from "@/components/article/VerdictBox";
import QuickAnswerBox from "@/components/ui/QuickAnswerBox";
import AdUnit from "@/components/ui/AdUnit";
import FAQAccordion from "@/components/ui/FAQAccordion";
import JsonLd from "@/components/seo/JsonLd";
import { getArticle, ARTICLES } from "@/lib/articles";
import { articleSchema } from "@/lib/schema";

const article = getArticle("know-your-rights", "consumer-rights-usa")!;

export const metadata: Metadata = {
  title: { absolute: article.seoTitle },
  description: article.metaDescription,
  alternates: { canonical: article.href },
  openGraph: {
    type: "article",
    title: article.seoTitle,
    description: article.metaDescription,
    publishedTime: article.datePublished,
    modifiedTime: article.dateModified,
  },
};

const headings = [
  { id: "returns-myth", text: "The Return Policy Myth" },
  { id: "cooling-off", text: "The 3-Day Cooling-Off Rule" },
  { id: "mail-order", text: "Online & Phone Order Shipping Rights" },
  { id: "warranties", text: "Warranty Rights (Magnuson-Moss)" },
  { id: "deceptive-ads", text: "Deceptive Advertising & Bait-and-Switch" },
  { id: "chargebacks", text: "Credit Card Dispute Rights (FCBA)" },
  { id: "data-privacy", text: "Data Privacy Rights" },
  { id: "how-to-complain", text: "How to Actually File a Complaint" },
  { id: "faq", text: "Frequently Asked Questions" },
  { id: "bottom-line", text: "The Bottom Line" },
];

const faqs = [
  {
    question: "Can I return anything within 30 days no matter what?",
    answer:
      "No — this is one of the most common consumer-rights myths. There's no federal law giving you a general right to return in-store purchases for any reason. Return windows (30 days, 90 days, final sale, etc.) are entirely up to the individual store's policy, which is usually posted at the register or on the receipt. The one major exception is items you never received or that arrived defective — those trigger different rights.",
  },
  {
    question: "What's the difference between an express and implied warranty?",
    answer:
      "An express warranty is a specific written or verbal promise the seller makes (\"2-year warranty on parts and labor\"). An implied warranty exists automatically under state law even if nothing was promised in writing — it's a baseline guarantee that a product will do what products of that type are supposed to do. Some sellers try to disclaim implied warranties by selling items \"as is\" — that's generally legal for used goods but restricted or banned for new goods in several states.",
  },
  {
    question: "Does the Cooling-Off Rule apply to online purchases?",
    answer:
      "No. The FTC's Cooling-Off Rule specifically covers sales made in person away from the seller's normal place of business — at your home, a hotel conference room, a temporary sales event, and similar settings — for more than $25. Ordinary online or in-store purchases aren't covered by this particular rule, though other protections (like the shipping-time rules or your card issuer's return policy) may still apply.",
  },
  {
    question: "Is there one federal law that protects my data privacy?",
    answer:
      "No — the US doesn't have a single comprehensive federal consumer data privacy law like the EU's GDPR. Protection is a patchwork: the FTC polices deceptive privacy practices under Section 5 of the FTC Act, sector-specific federal laws cover things like health records (HIPAA) and financial data (GLBA), and a growing number of states — California, Colorado, Virginia, and others — have passed their own comprehensive privacy statutes with rights to access, delete, and opt out of the sale of your data.",
  },
  {
    question: "What can I do if a company just ignores my complaint?",
    answer:
      "Escalate in this order: a written complaint to the company (keep a copy), a chargeback through your card issuer if you paid by credit card, a complaint to the FTC or your state Attorney General's consumer protection division, and — if the amount justifies it — small claims court. A well-written demand letter often resolves things before you need to go that far; see our free template.",
  },
];

export default function Page() {
  const related = ARTICLES.filter(
    (a) => a.href !== article.href && a.status === "published"
  ).slice(0, 3);

  return (
    <>
      <JsonLd data={articleSchema(article)} />
      <div className="container-page">
        <ArticleHeader
          article={article}
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "Know Your Rights", href: "/know-your-rights/" },
            { label: article.title },
          ]}
        />

        <div className="grid gap-12 pb-20 lg:grid-cols-[220px_1fr]">
          <TableOfContents headings={headings} />

          <div className="min-w-0 max-w-3xl">
            <QuickAnswerBox
              points={[
                "There's no federal law requiring stores to accept returns — that's store policy. Federal rights kick in for specific situations: door-to-door sales, mail/phone/internet orders, and defective goods under warranty.",
                "The FTC's Cooling-Off Rule gives you 3 business days to cancel most sales made away from a seller's normal place of business (like your home) for more than $25.",
                "The Fair Credit Billing Act lets you dispute a credit card charge in writing within 60 days of the statement — and you don't have to pay the disputed amount while it's investigated.",
              ]}
            />

            <AdUnit position="hero" />

            <div className="article-prose">
              <p>
                Consumer protection in the US isn&rsquo;t one single law —
                it&rsquo;s a stack of federal statutes, FTC rules, and state
                laws that each cover a specific slice of the buying
                experience: how you were sold something, what happens if it
                doesn&rsquo;t work, how you can dispute a charge, and what a
                company is allowed to do with your data. Most people know
                fragments of this and assume the rest. Here&rsquo;s the
                actual, sourced picture.
              </p>

              <h2 id="returns-myth">The Return Policy Myth</h2>
              <p>
                Start with the biggest misconception: <strong>there is no
                federal law requiring any store to accept a return</strong>{" "}
                for a product you simply changed your mind about. Return
                windows, restocking fees, and &ldquo;final sale&rdquo;
                policies are entirely up to the individual retailer. Some
                states require stores to conspicuously post their return
                policy if they have restrictions (so you can't be surprised
                at the counter), but none require a specific window like 30
                or 90 days.
              </p>
              <p>
                What <em>is</em> legally different: items that arrived
                defective, damaged, or not as described. Those trigger
                warranty and, for online/phone orders, shipping-rule
                protections — covered below — regardless of the store's
                general return policy.
              </p>

              <h2 id="cooling-off">The 3-Day Cooling-Off Rule</h2>
              <p>
                The FTC&rsquo;s Cooling-Off Rule (16 CFR Part 429) gives you{" "}
                <strong>3 business days</strong> to cancel a purchase of
                $25 or more made somewhere other than the seller&rsquo;s
                normal place of business — your home, a hotel conference
                room, a temporary kiosk, a fairground, or a similar
                location. The seller must give you two copies of a
                cancellation form and orally inform you of your right to
                cancel at the time of sale.
              </p>
              <p>
                It does <strong>not</strong> apply to ordinary purchases
                made at a store, or to most online and phone orders — those
                are covered by different rules (next section).
              </p>

              <AdUnit position="mid-1" />

              <h2 id="mail-order">Online &amp; Phone Order Shipping Rights</h2>
              <p>
                The FTC&rsquo;s Mail, Internet, or Telephone Order
                Merchandise Rule requires sellers to ship within the time
                frame they advertised — or, if none was stated, within{" "}
                <strong>30 days</strong> of taking your order. If they
                can&rsquo;t meet that window, they must notify you and give
                you the choice to cancel for a full refund or agree to the
                delay.
              </p>
              <p>
                If your order is cancelled — by you or the seller — a
                refund must generally be issued within{" "}
                <strong>7 business days</strong> for a credit card purchase,
                or within one billing cycle for other payment methods.
              </p>

              <h2 id="warranties">Warranty Rights (Magnuson-Moss)</h2>
              <p>
                The Magnuson-Moss Warranty Act (15 U.S.C. § 2301) doesn&rsquo;t
                force any company to offer a warranty — products can
                legally be sold &ldquo;as is.&rdquo; But once a seller{" "}
                <em>does</em> offer one, the Act controls how it must be
                written and disclosed, and bans certain unfair practices,
                like voiding your warranty just because you used a
                third-party part or independent repair shop for routine
                maintenance (a protection reinforced further by the FTC's
                2021 right-to-repair enforcement policy).
              </p>
              <ul>
                <li>
                  <strong>Express warranty</strong> — a specific written or
                  verbal promise (&ldquo;2 years, parts and labor&rdquo;).
                </li>
                <li>
                  <strong>Implied warranty</strong> — exists automatically
                  under state law (the &ldquo;warranty of
                  merchantability&rdquo;) even without a written promise;
                  some states restrict how much sellers can disclaim this
                  for new goods.
                </li>
              </ul>

              <AdUnit position="mid-2" />

              <h2 id="deceptive-ads">Deceptive Advertising &amp; Bait-and-Switch</h2>
              <p>
                Section 5 of the FTC Act broadly bans &ldquo;unfair or
                deceptive acts or practices in commerce.&rdquo; In practice,
                this covers a lot of ground:
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Practice</th>
                      <th>Why It's Illegal</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Bait-and-switch</td>
                      <td>Advertising a product to lure you in, then pressuring you toward a different, pricier one</td>
                    </tr>
                    <tr>
                      <td>Hidden mandatory fees</td>
                      <td>Advertising a price that excludes fees you'll unavoidably have to pay</td>
                    </tr>
                    <tr>
                      <td>Fake urgency ("only 2 left!")</td>
                      <td>Falsely implying scarcity or a limited-time deal that doesn't actually expire</td>
                    </tr>
                    <tr>
                      <td>Fake or paid reviews without disclosure</td>
                      <td>The FTC's 2024 rule explicitly bans undisclosed paid reviews and review-buying</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 id="chargebacks">Credit Card Dispute Rights (FCBA)</h2>
              <p>
                The Fair Credit Billing Act gives you the right to dispute a
                credit card charge in writing within{" "}
                <strong>60 days</strong> of the statement date on which it
                first appeared. Once you dispute it, the issuer generally
                has 30 days to acknowledge your claim and 90 days total to
                investigate — and importantly,{" "}
                <strong>you don&rsquo;t have to pay the disputed amount</strong>{" "}
                while the investigation is pending (though the rest of your
                bill is still due).
              </p>
              <p>
                This applies to genuine billing errors and undelivered or
                misrepresented goods — not simply being unhappy with an
                item's quality after it arrived as described, which is a
                separate return/warranty question rather than a
                &ldquo;billing error.&rdquo;
              </p>

              <h2 id="data-privacy">Data Privacy Rights</h2>
              <p>
                Unlike the EU, the US has no single comprehensive federal
                consumer privacy law. Protection is a patchwork:
              </p>
              <ul>
                <li>
                  The <strong>FTC</strong> can act against companies whose
                  actual data practices contradict their stated privacy
                  policy, under its general deceptive-practices authority.
                </li>
                <li>
                  Sector-specific federal laws cover certain categories —{" "}
                  <strong>HIPAA</strong> for health records,{" "}
                  <strong>GLBA</strong> for financial data,{" "}
                  <strong>COPPA</strong> for children's data online.
                </li>
                <li>
                  A growing list of states — including California, Colorado,
                  Virginia, Connecticut, and Utah — have passed comprehensive
                  privacy statutes giving residents rights to access, delete,
                  correct, and opt out of the sale of their personal data.
                </li>
              </ul>
              <p>
                If data brokers are the specific issue, see our guide on{" "}
                <Link href="/know-your-rights/how-to-remove-personal-info-internet/">
                  removing your personal information from the internet
                </Link>
                .
              </p>

              <h2 id="how-to-complain">How to Actually File a Complaint</h2>
              <ol>
                <li>
                  <strong>Put it in writing to the company first.</strong>{" "}
                  Keep a dated copy. Many disputes resolve at this stage
                  alone.
                </li>
                <li>
                  <strong>Dispute the charge with your card issuer</strong>{" "}
                  if you paid by credit card and the company won't cooperate.
                </li>
                <li>
                  <strong>File with the FTC</strong> at
                  reportfraud.ftc.gov, and with your{" "}
                  <strong>state Attorney General's</strong> consumer
                  protection office — both track patterns and can act on
                  repeat offenders even if they don't resolve your
                  individual case directly.
                </li>
                <li>
                  <strong>Send a formal demand letter</strong>, then consider{" "}
                  <Link href="/self-help-guides/small-claims-court-guide/">
                    small claims court
                  </Link>{" "}
                  if the amount justifies it.
                </li>
              </ol>

              <h2 id="faq">Frequently Asked Questions</h2>
            </div>

            <FAQAccordion items={faqs} />

            <div className="mt-10">
              <VerdictBox id="bottom-line">
                <p>
                  The rights that actually protect you as a consumer are
                  specific and situational — a return policy is store
                  discretion, but shipping delays, defective goods,
                  deceptive ads, and billing errors are all backed by real
                  federal law with real remedies. Know which bucket your
                  situation falls into, put your complaint in writing, and
                  escalate methodically rather than assuming there's nothing
                  you can do.
                </p>
              </VerdictBox>
            </div>

            <AdUnit position="above-footer" />
          </div>
        </div>

        <RelatedArticles articles={related} />
      </div>
    </>
  );
}
