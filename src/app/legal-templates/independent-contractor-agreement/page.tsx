import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ArticleMetaBar from "@/components/ui/ArticleMetaBar";
import LegalDisclaimer from "@/components/ui/LegalDisclaimer";
import AdUnit from "@/components/ui/AdUnit";
import FAQAccordion from "@/components/ui/FAQAccordion";
import RelatedArticles from "@/components/article/RelatedArticles";
import JsonLd from "@/components/seo/JsonLd";
import { getArticle, ARTICLES } from "@/lib/articles";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

const article = getArticle("legal-templates", "independent-contractor-agreement")!;

export const metadata: Metadata = {
  title: { absolute: article.seoTitle },
  description: article.metaDescription,
  alternates: { canonical: article.href },
};

const faqs = [
  {
    question: "Does signing this agreement guarantee the IRS won't reclassify the worker as an employee?",
    answer:
      "No — this is the single most important thing to understand about contractor agreements. The IRS and state agencies look at the actual day-to-day working relationship, not just the contract's title or language. A worker treated like an employee in practice — set hours, required tools, ongoing supervision of methods rather than results — can be reclassified regardless of what the agreement says.",
  },
  {
    question: "Who owns work product created under this agreement?",
    answer:
      "By default in many jurisdictions, a contractor (unlike an employee under \"work for hire\" doctrine for certain categories) may retain rights to what they create unless the contract explicitly assigns intellectual property to the client. This is exactly why an IP assignment clause is essential — don't assume ownership transfers automatically just because you paid for the work.",
  },
  {
    question: "Should payment be hourly or a fixed fee?",
    answer:
      "A fixed fee for defined deliverables is one of the factors that supports genuine contractor status under the IRS's financial-control test, since it reflects a business relationship rather than paying for time the way an employer pays an employee. Hourly billing isn't automatically disqualifying, but a fixed project fee is generally the stronger structure if classification risk is a concern.",
  },
  {
    question: "Do I need a separate agreement for every project with the same contractor?",
    answer:
      "Not necessarily — a single agreement can cover an ongoing relationship if it clearly defines each project's scope (often through referenced statements of work or exhibits) rather than one open-ended, indefinite arrangement, which starts to look more like employment the longer and less-defined it runs.",
  },
];

export default function Page() {
  const related = ARTICLES.filter(
    (a) => a.href !== article.href && a.status === "published"
  ).slice(0, 3);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Legal Templates", href: "/legal-templates/" },
    { label: article.title },
  ];

  return (
    <>
      <JsonLd data={articleSchema(article)} />
      <JsonLd data={breadcrumbSchema(breadcrumbItems)} />
      <div className="container-page pb-20 pt-10 md:pt-14">
        <Breadcrumb items={breadcrumbItems} />
        <h1 className="text-display-h1 mt-4 max-w-2xl text-ink">{article.title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{article.dek}</p>
        <div className="mt-6">
          <ArticleMetaBar
            datePublished={article.datePublished}
            dateModified={article.dateModified}
            readingTime={article.readingTime}
            appliesTo={article.appliesTo}
          />
        </div>
        <div className="mt-6 max-w-2xl">
          <LegalDisclaimer text="This template covers a standard, straightforward services arrangement. It's not a substitute for legal advice — for high-value engagements, multi-party arrangements, or anything with significant IP stakes, have the final agreement reviewed by a licensed attorney." />
        </div>

        <div className="mt-10 max-w-2xl">
          <AdUnit position="hero" />
        </div>

        <div className="article-prose mt-4 max-w-2xl">
          <h2>Why This Document Matters</h2>
          <p>
            An independent contractor agreement does two jobs at once: it
            sets clear business terms (scope, pay, deadlines, ownership of
            the work), and it documents the independent nature of the
            relationship. That second part matters more than most people
            realize — misclassifying an employee as a contractor is one of
            the most commonly audited issues at both the federal and state
            level, and it exposes the hiring business to back taxes,
            penalties, and unpaid benefits claims.
          </p>

          <h2>The Misclassification Risk You Can&rsquo;t Contract Around</h2>
          <p>
            The IRS applies a common-law test across three categories —{" "}
            <strong>behavioral control</strong> (does the business direct
            how, when, and where the work is done?),{" "}
            <strong>financial control</strong> (does the worker have a
            real, independent business — their own tools, ability to work
            for others, opportunity for profit or loss?), and the{" "}
            <strong>type of relationship</strong> (is it open-ended and
            indefinite, or scoped to a specific project?). No single factor
            decides the outcome, and critically:{" "}
            <strong>
              a written agreement labeled &ldquo;independent
              contractor&rdquo; has never, by itself, won a
              misclassification case
            </strong>
            . If the actual working relationship looks like employment —
            set hours, required tools, ongoing supervision of methods
            rather than results — that reality controls, not the
            contract&rsquo;s title.
          </p>

          <div className="mt-6 max-w-2xl">
            <AdUnit position="mid-1" />
          </div>

          <h2>Independent Contractor Agreement Template</h2>
          <div className="not-prose rounded-lg border border-mist bg-paper-raised p-6 font-mono text-[13px] leading-relaxed text-ink md:p-8">
            <p className="font-semibold">INDEPENDENT CONTRACTOR AGREEMENT</p>
            <p className="mt-3">
              This Independent Contractor Agreement (&ldquo;Agreement&rdquo;)
              is entered into as of [DATE], between [CLIENT NAME], with an
              address at [CLIENT ADDRESS] (&ldquo;Client&rdquo;), and
              [CONTRACTOR NAME], with an address at [CONTRACTOR ADDRESS]
              (&ldquo;Contractor&rdquo;).
            </p>
            <p className="mt-3">
              <strong>1. Scope of Services.</strong> Contractor shall
              provide the following services to Client: [DESCRIBE
              SERVICES/DELIVERABLES IN DETAIL]. Contractor shall determine
              the method, manner, and means of performing the services,
              subject to the deliverable specifications above.
            </p>
            <p className="mt-3">
              <strong>2. Independent Contractor Status.</strong> Contractor
              is an independent contractor, not an employee, agent, or
              partner of Client. Contractor is solely responsible for all
              federal, state, and local taxes arising from payments under
              this Agreement, and is not entitled to any employee
              benefits.
            </p>
            <p className="mt-3">
              <strong>3. Compensation.</strong> Client shall pay Contractor
              [FEE AMOUNT/STRUCTURE] within [NUMBER] days of [invoice
              receipt / milestone completion]. Late payments accrue
              interest at [RATE]% per month.
            </p>
            <p className="mt-3">
              <strong>4. Term &amp; Termination.</strong> This Agreement
              begins on [START DATE] and continues until [END DATE /
              completion of services], unless terminated earlier by either
              party with [NUMBER] days&rsquo; written notice.
            </p>
            <p className="mt-3">
              <strong>5. Intellectual Property.</strong> Upon full payment,
              Contractor assigns to Client all right, title, and interest
              in the deliverables created under this Agreement. Contractor
              retains rights to any pre-existing materials incorporated
              into the work, and grants Client a license to use them as
              part of the deliverables.
            </p>
            <p className="mt-3">
              <strong>6. Confidentiality.</strong> Contractor shall not
              disclose Client&rsquo;s confidential information, obtained
              during the engagement, to any third party, both during and
              after the term of this Agreement.
            </p>
            <p className="mt-3">
              <strong>7. Indemnification.</strong> Each party shall
              indemnify the other against claims arising from its own
              negligence, willful misconduct, or breach of this Agreement.
            </p>
            <p className="mt-3">
              <strong>8. Governing Law.</strong> This Agreement is governed
              by the laws of the State of [STATE], without regard to
              conflict-of-law principles.
            </p>
            <p className="mt-3">
              <strong>Signatures:</strong> _________________________
              (Client) &nbsp;&nbsp; Date: _________
            </p>
            <p className="mt-1">
              _________________________ (Contractor) &nbsp;&nbsp; Date:
              _________
            </p>
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Copy the template above and fill in the bracketed fields. For
            engagements involving significant IP, multiple deliverable
            phases, or payment over $10,000, consider having the finished
            document reviewed by an attorney before signing.
          </p>

          <div className="mt-6 max-w-2xl">
            <AdUnit position="mid-2" />
          </div>

          <h2>Clauses Worth Extra Attention</h2>
          <ul>
            <li>
              <strong>Scope of services</strong> — be specific.
              &ldquo;Marketing services&rdquo; invites disputes;
              &ldquo;design and deliver 6 social media graphics per month
              per the attached brief&rdquo; doesn&rsquo;t.
            </li>
            <li>
              <strong>IP assignment</strong> — without this clause, a
              contractor may retain rights to what they created even after
              you&rsquo;ve paid for it, depending on the type of work and
              jurisdiction.
            </li>
            <li>
              <strong>Payment structure</strong> — a fixed fee for defined
              deliverables supports genuine contractor status more than
              open-ended hourly billing that resembles a paycheck.
            </li>
            <li>
              <strong>Termination notice</strong> — a reasonable notice
              period protects both sides from an abrupt end mid-project.
            </li>
          </ul>

          <h2>Frequently Asked Questions</h2>
        </div>

        <FAQAccordion items={faqs} />

        <div className="mt-10 max-w-2xl">
          <AdUnit position="above-footer" />
        </div>

        <RelatedArticles articles={related} />
      </div>
    </>
  );
}
