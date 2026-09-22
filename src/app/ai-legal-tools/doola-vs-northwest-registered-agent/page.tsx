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

const article = getArticle("ai-legal-tools", "doola-vs-northwest-registered-agent")!;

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
  { id: "different-audiences", text: "Built for Two Different Founders" },
  { id: "pricing", text: "Pricing Compared" },
  { id: "non-us-founders", text: "Why Non-US Founders Lean Toward Doola" },
  { id: "privacy-by-default", text: "Northwest's Privacy by Default" },
  { id: "who-wins", text: "Who Actually Wins" },
  { id: "faq", text: "Frequently Asked Questions" },
  { id: "bottom-line", text: "The Bottom Line" },
];

const faqs = [
  {
    question: "I'm a US citizen with an SSN — is there any reason to pick Doola?",
    answer:
      "Not usually on cost. If you have a Social Security Number, Northwest can form your LLC for roughly $39 plus state fees and renew registered agent service at around $125/year — meaningfully cheaper than Doola's bundled annual subscription, without losing anything you actually need as a US-based founder.",
  },
  {
    question: "Can Northwest Registered Agent help a non-US founder get an EIN?",
    answer:
      "Generally not without a Social Security Number or ITIN — this is precisely the gap Doola is built to fill, since the IRS EIN application process has extra requirements for applicants without an SSN that most standard registered-agent services aren't set up to navigate.",
  },
  {
    question: "What exactly does \"Privacy by Default\" mean in practice?",
    answer:
      "Northwest substitutes its own business address for yours on every legally permissible field on state filings — not just the registered agent designation, but organizer and correspondence fields too — so your home address doesn't end up in a public, searchable business filing. It's included automatically at no extra cost, not an upsell.",
  },
  {
    question: "Does either service help with ongoing bookkeeping or taxes?",
    answer:
      "Doola markets bundled bookkeeping and tax-filing add-ons alongside formation, aimed at founders who want most of their back-office needs under one vendor. Northwest focuses more narrowly on formation and registered agent service, so ongoing bookkeeping is typically a separate tool in Northwest's model.",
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
                "Doola is built specifically for non-US founders who need an EIN, US bank access, and compliance support without a Social Security Number — Northwest generally can't serve that need.",
                "For US-based founders with an SSN, Northwest is meaningfully cheaper: roughly $39 formation plus ~$125/year registered agent, versus Doola's bundled annual subscription.",
                "Northwest's \"Privacy by Default\" automatically keeps your home address off public filings at no extra charge — a real differentiator if you're US-based and privacy-conscious.",
              ]}
            />

            <AdUnit position="hero" />

            <div className="article-prose">
              <p>
                Doola and Northwest Registered Agent both form LLCs, but
                they're solving different problems for different people.
                The right pick mostly comes down to one question before you
                look at anything else: are you a US resident with a Social
                Security Number, or a founder based outside the US?
                Pricing referenced below reflects publicly listed rates at
                the time of writing — confirm current pricing directly with
                each provider before purchasing.
              </p>

              <h2 id="different-audiences">Built for Two Different Founders</h2>
              <p>
                <strong>Doola</strong> markets itself explicitly to global,
                non-US founders — its core value proposition bundles LLC
                formation with EIN assistance, US mailing address, and
                banking introductions specifically for people who don't
                have an SSN or ITIN. <strong>Northwest Registered Agent</strong>{" "}
                is built around US-based formation and registered agent
                service with an emphasis on privacy, at a lower price point
                for people who already have the paperwork (SSN/ITIN) a
                standard US LLC filing requires.
              </p>

              <h2 id="pricing">Pricing Compared</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th></th>
                      <th>Doola</th>
                      <th>Northwest Registered Agent</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>LLC formation</td>
                      <td>Bundled into subscription</td>
                      <td>~$39 + state fee</td>
                    </tr>
                    <tr>
                      <td>Registered agent service</td>
                      <td>Included first year, then bundled</td>
                      <td>~$125/year (1–4 states)</td>
                    </tr>
                    <tr>
                      <td>Ongoing annual cost</td>
                      <td>~$297/year (bundled, not unbundleable)</td>
                      <td>~$125/year</td>
                    </tr>
                    <tr>
                      <td>EIN without SSN/ITIN</td>
                      <td>Supported</td>
                      <td>Not generally supported</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                <em>
                  Prices are approximate and change — always verify current
                  rates directly with each provider.
                </em>
              </p>

              <AdUnit position="mid-1" />

              <h2 id="non-us-founders">Why Non-US Founders Lean Toward Doola</h2>
              <p>
                Getting a US EIN without a Social Security Number involves
                extra IRS steps most generic registered-agent services
                aren't built to walk you through, and opening a US business
                bank account as a non-resident is its own separate
                challenge most standard formation services don't touch at
                all. Doola's whole model is built around solving exactly
                these two problems together, which is a genuinely narrow
                but real gap in the market — if this is your situation,
                it's the more relevant comparison point than price alone.
              </p>

              <h2 id="privacy-by-default">Northwest&rsquo;s Privacy by Default</h2>
              <p>
                Northwest's trademarked &ldquo;Privacy by Default&rdquo;
                approach substitutes its own address for yours on every
                state filing field where that's legally permitted — not
                just the registered agent line, but organizer and
                correspondence fields too — automatically, at no extra
                cost. For a US-based founder who doesn't want a home
                address sitting in a permanently public, searchable state
                business database, this is a meaningful and unusually
                thorough privacy feature compared to competitors that treat
                address privacy as a paid add-on.
              </p>

              <AdUnit position="mid-2" />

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
                      <td>Non-US founder, no SSN/ITIN, need US banking</td>
                      <td>Doola</td>
                    </tr>
                    <tr>
                      <td>US resident, cost-focused</td>
                      <td>Northwest</td>
                    </tr>
                    <tr>
                      <td>US resident, privacy-focused</td>
                      <td>Northwest</td>
                    </tr>
                    <tr>
                      <td>Want bookkeeping/tax filing bundled in</td>
                      <td>Doola</td>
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
                  This isn't really a head-to-head — it's two services
                  built for different founders. If you're a non-US resident
                  who needs an EIN and US banking without an SSN, Doola
                  solves a real problem Northwest generally can't. If
                  you're US-based, Northwest is cheaper and adds a genuine
                  privacy feature most competitors charge extra for. Start
                  from your own residency and paperwork situation, not the
                  feature list.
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
