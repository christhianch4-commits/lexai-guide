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

const article = getArticle("ai-legal-tools", "donotpay-alternatives")!;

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
  { id: "ftc-action", text: "Why This List Exists: The FTC Order" },
  { id: "by-task", text: "The Best Tool by Task, Not by Brand" },
  { id: "subscription-cancellation", text: "Subscription Cancellation" },
  { id: "bill-negotiation", text: "Bill Negotiation" },
  { id: "small-claims", text: "Small Claims Filing" },
  { id: "comparison-table", text: "Comparison at a Glance" },
  { id: "faq", text: "Frequently Asked Questions" },
  { id: "bottom-line", text: "The Bottom Line" },
];

const faqs = [
  {
    question: "Is DoNotPay illegal or shut down now?",
    answer:
      "No — DoNotPay still operates. The FTC order didn't shut the company down; it prohibits DoNotPay from claiming its AI performs like a real, licensed lawyer without evidence backing that claim, and required a $193,000 payment plus notice to affected subscribers from 2021–2023. The service itself continues to operate under those restrictions.",
  },
  {
    question: "Can any of these tools actually represent me in court?",
    answer:
      "No — none of the tools on this list, including DoNotPay, are licensed to practice law or appear in court on your behalf. They automate specific tasks (drafting a letter, filling out a form, negotiating a bill by phone or chat) that support your own case, not substitute for representation. For small claims specifically, you represent yourself; see our full guide to the process.",
  },
  {
    question: "Do bill negotiation services really work?",
    answer:
      "Often, yes, for negotiable recurring bills like cable, internet, and phone plans, where providers routinely offer retention discounts that aren't advertised. Results vary by provider and account history, and most of these services only charge if they actually save you money — read the fee structure (flat fee vs. percentage of savings) before signing up.",
  },
  {
    question: "Which is cheapest for just canceling subscriptions?",
    answer:
      "Manually canceling directly with each provider is always free. Paid tools earn their fee by finding forgotten recurring charges you didn't know about and handling the cancellation calls/chats for you — worth it mainly if you suspect you're paying for subscriptions you've lost track of.",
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
                "The FTC finalized a formal order against DoNotPay in January 2025, requiring $193,000 in consumer relief and barring the company from claiming its AI performs like a real lawyer without evidence.",
                "No tool on this list — DoNotPay included — can represent you in court. Each one automates a specific task: subscription cancellation, bill negotiation, or small claims paperwork.",
                "The best \"alternative\" usually isn't one all-purpose app — it's the specific tool built for your specific task, which often does that one thing better than a generalist competitor.",
              ]}
            />

            <AdUnit position="hero" />

            <div className="article-prose">
              <p>
                DoNotPay built its reputation on being the &ldquo;world's
                first robot lawyer&rdquo; — a single app that could fight
                parking tickets, cancel subscriptions, negotiate bills, and
                draft legal documents. Whether that positioning ever
                matched reality is no longer just a marketing debate.
              </p>

              <h2 id="ftc-action">Why This List Exists: The FTC Order</h2>
              <p>
                On January 16, 2025, the Federal Trade Commission voted 5-0
                to finalize an order against DoNotPay. According to the
                FTC's own announcement, the company{" "}
                <strong>
                  did not test whether its &ldquo;AI lawyer&rdquo; performed
                  to the level of a human lawyer
                </strong>{" "}
                and did not hire or retain attorneys to verify the
                accuracy of its legal document generation and advice
                features, despite marketing it as a substitute for one. The
                final order requires DoNotPay to{" "}
                <strong>pay $193,000</strong> in monetary relief, notify
                subscribers who signed up between 2021 and 2023 about the
                settlement, and{" "}
                <strong>
                  stop advertising that its service performs like a real
                  lawyer
                </strong>{" "}
                unless it has evidence to back that claim.
              </p>
              <p>
                To be clear: DoNotPay still operates, and this order
                doesn't mean every feature is unreliable. It's a useful
                reminder, though, that &ldquo;AI lawyer&rdquo; marketing
                deserves real scrutiny — and that task-specific tools built
                by companies that make narrower, more testable claims are
                often the safer bet.
              </p>

              <AdUnit position="mid-1" />

              <h2 id="by-task">The Best Tool by Task, Not by Brand</h2>
              <p>
                Rather than one do-everything replacement, the more
                reliable approach is picking the strongest tool for each
                specific job:
              </p>

              <h2 id="subscription-cancellation">Subscription Cancellation</h2>
              <p>
                <strong>Rocket Money</strong> (formerly Truebill) scans
                your linked accounts for recurring charges you may have
                forgotten about, with a free tier for detection and a paid
                Premium tier (roughly $7&ndash;$14/month) that adds a
                cancellation concierge who handles the calls or chats for
                you.
              </p>

              <h2 id="bill-negotiation">Bill Negotiation</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Tool</th>
                      <th>Fee Structure</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>BillShark</td>
                      <td>One-time fee, ~40% of first-year savings — no savings, no fee</td>
                    </tr>
                    <tr>
                      <td>Rocket Money</td>
                      <td>35–60% of first-year savings</td>
                    </tr>
                    <tr>
                      <td>Hiatus</td>
                      <td>Flat rate — ~$10/month or ~$48/year, regardless of savings</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Percentage-based services align their incentive with yours
                (they only make money if you save money) but can cost more
                in absolute terms on a large negotiated discount. A flat
                monthly fee is more predictable if you plan to use the
                service across multiple bills over time.
              </p>

              <AdUnit position="mid-2" />

              <h2 id="small-claims">Small Claims Filing</h2>
              <p>
                No app — DoNotPay included — files or argues a small claims
                case for you in a way that replaces understanding the
                process yourself, since you're the one who has to appear
                (in person or virtually) at the actual hearing. What
                genuinely helps here is a clear walkthrough of the filing
                process itself and a solid demand letter before you ever
                file. See our{" "}
                <Link href="/self-help-guides/small-claims-court-guide/">
                  complete small claims court guide
                </Link>{" "}
                and{" "}
                <Link href="/legal-templates/demand-letter-template/">
                  free demand letter generator
                </Link>{" "}
                — both cost nothing and put you in direct control of your
                own paperwork.
              </p>

              <h2 id="comparison-table">Comparison at a Glance</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Task</th>
                      <th>Best Tool</th>
                      <th>Typical Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Find &amp; cancel forgotten subscriptions</td>
                      <td>Rocket Money</td>
                      <td>Free tier / ~$7–$14/mo Premium</td>
                    </tr>
                    <tr>
                      <td>Negotiate cable/phone/internet bills</td>
                      <td>BillShark or Hiatus</td>
                      <td>~40% of savings, or flat ~$10/mo</td>
                    </tr>
                    <tr>
                      <td>Draft a demand letter</td>
                      <td>LexAI Guide's free generator</td>
                      <td>Free</td>
                    </tr>
                    <tr>
                      <td>File a small claims case</td>
                      <td>Your state's own court process</td>
                      <td>$30–$100 filing fee</td>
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
                  DoNotPay isn't the only bot in town, and after the FTC's
                  2025 order over its &ldquo;AI lawyer&rdquo; claims, it
                  isn't automatically the safest default either. Pick tools
                  built around a specific, testable task — subscription
                  detection, bill negotiation, document drafting — rather
                  than one brand promising to replace a lawyer across the
                  board.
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
