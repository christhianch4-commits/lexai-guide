import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ArticleMetaBar from "@/components/ui/ArticleMetaBar";
import LegalDisclaimer from "@/components/ui/LegalDisclaimer";
import StatuteOfLimitationsCalculator from "@/components/calculators/StatuteOfLimitationsCalculator";
import AdUnit from "@/components/ui/AdUnit";
import FAQAccordion from "@/components/ui/FAQAccordion";
import RelatedArticles from "@/components/article/RelatedArticles";
import JsonLd from "@/components/seo/JsonLd";
import { getArticle, ARTICLES } from "@/lib/articles";
import { webApplicationSchema, breadcrumbSchema } from "@/lib/schema";

const article = getArticle("calculators", "statute-of-limitations")!;

export const metadata: Metadata = {
  title: { absolute: article.seoTitle },
  description: article.metaDescription,
  alternates: { canonical: article.href },
};

const faqs = [
  {
    question: "When does the clock actually start?",
    answer:
      "Generally from the date of the breach — when the contract was actually violated (a missed payment, undelivered goods) — not the date you signed the contract. Some situations use a \"discovery rule,\" starting the clock when you reasonably discovered the breach instead, but the breach date is the standard starting point for most contract claims.",
  },
  {
    question: "Does this cover oral contracts too?",
    answer:
      "No — this tool covers written contracts specifically. Most states set a shorter statute of limitations for oral (unwritten) agreements than for written ones, precisely because they're harder to prove. Check your specific state's rule for oral contracts separately.",
  },
  {
    question: "What happens if I file after the deadline?",
    answer:
      "The court will almost certainly dismiss your case if the other side raises the statute of limitations as a defense — it doesn't matter how strong your underlying claim is once the deadline has passed. There are limited exceptions (the discovery rule, certain tolling provisions for minors or active-duty military), but don't count on one applying to your situation without confirming it first.",
  },
  {
    question: "Can a contract set its own, different limitations period?",
    answer:
      "In many states, parties can agree to shorten the statute of limitations in the contract itself (though rarely extend it), as long as the shortened period is reasonable. Check the contract's own terms in addition to your state's default rule.",
  },
];

export default function Page() {
  const related = ARTICLES.filter(
    (a) => a.status === "published" && a.pillar !== "calculators"
  ).slice(0, 3);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Calculators", href: "/calculators/" },
    { label: article.title },
  ];

  return (
    <>
      <JsonLd
        data={webApplicationSchema(
          "Statute of Limitations Checker",
          article.metaDescription,
          article.href
        )}
      />
      <JsonLd data={breadcrumbSchema(breadcrumbItems)} />
      <div className="container-page pb-20 pt-10 md:pt-14">
        <Breadcrumb items={breadcrumbItems} />
        <h1 className="text-display-h1 mt-4 max-w-2xl text-ink">{article.title}</h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">{article.dek}</p>
        <div className="mt-6">
          <ArticleMetaBar
            datePublished={article.datePublished}
            dateModified={article.dateModified}
            readingTime={article.readingTime}
            appliesTo={article.appliesTo}
          />
        </div>
        <div className="mt-6 max-w-2xl">
          <LegalDisclaimer text="Statute of limitations periods change by legislative session and can be affected by exceptions like the discovery rule or tolling. Confirm the current deadline for your specific situation with a licensed attorney before relying on it." />
        </div>

        <div className="mt-10 max-w-xl">
          <StatuteOfLimitationsCalculator />
        </div>

        <div className="mt-10 max-w-xl">
          <AdUnit position="mid-1" />
        </div>

        <div className="article-prose mt-4 max-w-xl">
          <h2>Why This Deadline Matters More Than People Realize</h2>
          <p>
            A statute of limitations isn&rsquo;t a soft guideline — it's a
            hard bar. Once it passes, the underlying merits of your claim
            stop mattering entirely, because the court will dismiss the
            case on the deadline alone if the other side raises it. For
            written contracts specifically, the deadline ranges from as
            short as 3 years in some states to as long as 10 years in
            others — a wide enough gap that assuming a national default
            number is genuinely risky.
          </p>
          <p>
            If you're closer to a demand letter than a lawsuit, don't wait
            on the letter to also start the clock — check{" "}
            <Link href="/self-help-guides/demand-letter-ignored/">
              what to do if a demand letter gets ignored
            </Link>{" "}
            so the process of escalating doesn't quietly eat into your
            filing deadline.
          </p>
          <h2>Frequently Asked Questions</h2>
        </div>

        <div className="max-w-xl">
          <FAQAccordion items={faqs} />
        </div>

        <div className="mt-10 max-w-xl">
          <AdUnit position="above-footer" />
        </div>

        <RelatedArticles articles={related} />
      </div>
    </>
  );
}
