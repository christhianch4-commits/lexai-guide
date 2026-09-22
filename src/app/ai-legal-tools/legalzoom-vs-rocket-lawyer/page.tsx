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

const article = getArticle("ai-legal-tools", "legalzoom-vs-rocket-lawyer")!;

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
  { id: "business-model", text: "Two Different Business Models" },
  { id: "pricing", text: "Pricing Compared" },
  { id: "documents", text: "Document Library" },
  { id: "attorney-access", text: "Attorney Access" },
  { id: "llc-formation", text: "LLC Formation Head-to-Head" },
  { id: "who-wins", text: "Who Actually Wins" },
  { id: "faq", text: "Frequently Asked Questions" },
  { id: "bottom-line", text: "The Bottom Line" },
];

const faqs = [
  {
    question: "Which is cheaper for forming an LLC?",
    answer:
      "LegalZoom offers a $0 basic LLC formation tier (you only pay state filing fees), which beats Rocket Lawyer's formation pricing on paper for a one-time filing. But LegalZoom's free tier is bare-bones — most people end up upgrading for operating agreement templates and registered agent service, which narrows the gap significantly. Compare the total out-the-door cost, not just the headline number.",
  },
  {
    question: "Do I need an attorney plan from either service?",
    answer:
      "Only if you actually expect to use it. Both attorney-access plans are worth the most to people who anticipate needing several consultations or document reviews over the plan period — for a single one-off question, the per-plan cost often exceeds what a local attorney would charge for a single consultation.",
  },
  {
    question: "Can I cancel a Rocket Lawyer membership anytime?",
    answer:
      "Rocket Lawyer's membership renews annually under its current pricing structure; check the specific cancellation and refund terms at signup, since subscription terms are exactly the kind of detail that changes between pricing updates.",
  },
  {
    question: "Is either service a substitute for a real attorney?",
    answer:
      "For routine, well-templated situations — a standard LLC, a simple will, a common lease — both can be genuinely sufficient. For anything with real complexity or high stakes (a contested estate, a multi-party business dispute, significant tax exposure), both services' own attorney-access tiers exist precisely because templates stop being enough at that point.",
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
            { label: "AI Legal Tools", href: "/ai-legal-tools/" },
            { label: article.title },
          ]}
        />

        <div className="grid gap-12 pb-20 lg:grid-cols-[220px_1fr]">
          <TableOfContents headings={headings} />

          <div className="min-w-0 max-w-3xl">
            <QuickAnswerBox
              points={[
                "LegalZoom sells products à la carte (pay per document or service); Rocket Lawyer sells an annual membership with unlimited documents and e-signatures included.",
                "Rocket Lawyer's document library is broader (350+ templates); LegalZoom's is smaller but generally more thoroughly drafted, with deeper intake questionnaires.",
                "If you need one document, one time, LegalZoom's à la carte pricing usually wins. If you'll create several documents or want ongoing attorney access, Rocket Lawyer's membership usually comes out ahead.",
              ]}
            />

            <AdUnit position="hero" />

            <div className="article-prose">
              <p>
                LegalZoom and Rocket Lawyer get compared constantly because
                they look similar from the outside — both sell LLC
                formation, wills, and legal documents backed by attorney
                support. Under the hood, they're built on opposite business
                models, and that difference matters more than any single
                feature comparison. Pricing referenced below reflects
                publicly listed rates at the time of writing — always
                confirm current pricing directly on each provider's site
                before purchasing, since both companies adjust pricing
                periodically.
              </p>

              <h2 id="business-model">Two Different Business Models</h2>
              <p>
                <strong>LegalZoom</strong> is à la carte: every product —
                an LLC filing, a will, a trademark application, a
                registered agent service — is its own separate purchase
                with its own price. <strong>Rocket Lawyer</strong> is
                subscription-based: one membership fee unlocks unlimited
                document creation and e-signatures across its entire
                library for as long as you're a member.
              </p>
              <p>
                This single difference explains most of the rest of the
                comparison. À la carte rewards people who need exactly one
                thing, once. A subscription rewards people who'll come back
                to the platform repeatedly.
              </p>

              <h2 id="pricing">Pricing Compared</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Service</th>
                      <th>LegalZoom</th>
                      <th>Rocket Lawyer</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>LLC formation</td>
                      <td>$0 (basic) to $299 + state fees</td>
                      <td>Included free with membership</td>
                    </tr>
                    <tr>
                      <td>Will</td>
                      <td>From ~$129 one-time</td>
                      <td>Included with membership</td>
                    </tr>
                    <tr>
                      <td>Trust</td>
                      <td>From ~$399 one-time</td>
                      <td>Included with membership</td>
                    </tr>
                    <tr>
                      <td>Attorney access</td>
                      <td>~$199–$469/year, separate plan</td>
                      <td>Included, scaling with membership tier</td>
                    </tr>
                    <tr>
                      <td>Membership</td>
                      <td>Not applicable (à la carte)</td>
                      <td>~$149–$349/year, unlimited documents</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                <em>
                  Prices are approximate and change — always verify current
                  rates on each provider's pricing page.
                </em>
              </p>

              <AdUnit position="mid-1" />

              <h2 id="documents">Document Library</h2>
              <p>
                Rocket Lawyer's library is larger — 350+ templates covering
                a wide range of everyday scenarios, all included once
                you're a member. LegalZoom's is narrower but generally
                leans on more detailed intake questionnaires, which can
                produce a more thoroughly tailored document for the
                specific situations it does cover.
              </p>

              <h2 id="attorney-access">Attorney Access</h2>
              <p>
                LegalZoom's attorney plan generally includes 30-minute
                consultations and document review, sold as its own
                subscription separate from any document purchase.
                Rocket Lawyer bundles attorney access directly into its
                membership tiers, with the amount of access scaling as you
                move up tiers — making it the stronger choice if you expect{" "}
                <em>ongoing</em> legal questions rather than a single
                consultation.
              </p>

              <AdUnit position="mid-2" />

              <h2 id="llc-formation">LLC Formation Head-to-Head</h2>
              <p>
                On paper, LegalZoom's $0 basic LLC tier looks unbeatable —
                you pay only your state's filing fee. In practice, that
                bare-bones tier usually doesn't include an operating
                agreement template, registered agent service, or an EIN
                filing service, all of which most new LLCs end up needing
                and purchasing separately. Rocket Lawyer includes LLC
                formation free with an active membership, which can work
                out cheaper in total once you account for the extras most
                people add on to LegalZoom's free tier.
              </p>

              <h2 id="who-wins">Who Actually Wins</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Your Situation</th>
                      <th>Better Fit</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>One-time document (a single will, one trademark filing)</td>
                      <td>LegalZoom</td>
                    </tr>
                    <tr>
                      <td>Forming an LLC plus ongoing documents (contracts, agreements)</td>
                      <td>Rocket Lawyer</td>
                    </tr>
                    <tr>
                      <td>Want ongoing attorney access for recurring questions</td>
                      <td>Rocket Lawyer</td>
                    </tr>
                    <tr>
                      <td>Estate planning only, done once</td>
                      <td>LegalZoom</td>
                    </tr>
                    <tr>
                      <td>Running a small business creating multiple contracts per year</td>
                      <td>Rocket Lawyer</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 id="faq">Frequently Asked Questions</h2>
            </div>

            <FAQAccordion items={faqs} />

            <div className="mt-10">
              <VerdictBox id="bottom-line">
                <p>
                  Neither service is objectively better — they're built for
                  different usage patterns. If you need exactly one document
                  and you're done, LegalZoom's pay-once model is usually
                  cheaper. If you'll be creating documents repeatedly or
                  want ongoing attorney access folded into one price,
                  Rocket Lawyer's membership usually wins on total value.
                  Match the model to how often you'll actually use it, not
                  just the sticker price of your first purchase.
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
