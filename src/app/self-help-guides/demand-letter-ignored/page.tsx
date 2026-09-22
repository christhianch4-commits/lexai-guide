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

const article = getArticle("self-help-guides", "demand-letter-ignored")!;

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
  { id: "how-long-to-wait", text: "How Long to Actually Wait" },
  { id: "step-1", text: "Step 1: Send a Final Notice" },
  { id: "step-2", text: "Step 2: Try Mediation" },
  { id: "step-3", text: "Step 3: File in Small Claims Court" },
  { id: "step-4", text: "Step 4: Escalate to an Attorney or Collections" },
  { id: "watch-the-clock", text: "Don't Lose Track of the Statute of Limitations" },
  { id: "faq", text: "Frequently Asked Questions" },
  { id: "bottom-line", text: "The Bottom Line" },
];

const faqs = [
  {
    question: "Should I call instead of sending another letter?",
    answer:
      "A phone call can work, but always follow it up in writing summarizing what was said — verbal promises are hard to prove later, and a written record is exactly what strengthens your position if this ends up in court. Never let a phone conversation replace your written paper trail entirely.",
  },
  {
    question: "Is a Final Notice legally different from a regular demand letter?",
    answer:
      "Not in a formal legal sense — it's a strategic escalation, not a distinct legal document. What makes it effective is tone and specificity: naming that this is your final attempt before a specific, named next action (small claims court, a collections agency, an attorney) by a firm date, rather than open-ended language.",
  },
  {
    question: "Is mediation legally binding?",
    answer:
      "Only if you both sign a written settlement agreement at the end. Mediation itself is voluntary and non-binding until that point — either side can walk away without an agreement, and you retain the right to still pursue small claims court or a lawsuit afterward if it doesn't resolve things.",
  },
  {
    question: "What if they respond but refuse to pay?",
    answer:
      "That's actually useful — a written refusal (or a lowball counteroffer) is evidence you can bring to a hearing showing you attempted good-faith resolution, and it may reveal their actual objection (a dispute over the amount, the facts, or something you can address before filing). Silence and outright refusal both point you toward the same next step: escalate.",
  },
  {
    question: "How many times should I follow up before giving up?",
    answer:
      "Two written attempts — the original demand letter and one Final Notice — is a reasonable, well-documented effort. Beyond that, further follow-ups without a new consequence attached (a filing, a collections referral) usually just signal that you won't actually escalate, which weakens your leverage rather than strengthening it.",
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
            { label: "Self-Help Guides", href: "/self-help-guides/" },
            { label: article.title },
          ]}
        />

        <div className="grid gap-12 pb-20 lg:grid-cols-[220px_1fr]">
          <TableOfContents headings={headings} />

          <div className="min-w-0 max-w-3xl">
            <QuickAnswerBox
              points={[
                "Silence isn't a dead end — it's information. It usually means escalate, not give up: a Final Notice, then mediation or small claims, then a formal collections or legal referral.",
                "Each step should raise the stakes and name a specific next consequence by a specific date — vague, repeated requests without an escalation attached tend to get ignored indefinitely.",
                "Track your state's statute of limitations the entire time you're negotiating — it keeps running even while you're waiting for a response.",
              ]}
            />

            <AdUnit position="hero" />

            <div className="article-prose">
              <p>
                You sent a clear, professional demand letter and got
                nothing back. That's more common than it feels in the
                moment — plenty of people and businesses simply ignore the
                first letter, hoping you'll drop it. The good news: silence
                doesn't close off your options, it just moves you to the
                next step in a fairly standard escalation ladder.
              </p>

              <h2 id="how-long-to-wait">How Long to Actually Wait</h2>
              <p>
                Give the deadline you already stated in your letter (most
                demand letters ask for 10&ndash;14 days) a few extra days
                of buffer for mail delivery and processing, then move.
                Waiting indefinitely doesn't make you look more reasonable
                — it just eats into your statute of limitations window for
                no benefit.
              </p>

              <AdUnit position="mid-1" />

              <h2 id="step-1">Step 1: Send a Final Notice</h2>
              <p>
                A &ldquo;Final Notice Before Legal Action&rdquo; is the
                same core letter with a sharper edge: it names the specific
                consequence (small claims court, a collections referral, an
                attorney) and a firm date, instead of an open-ended
                request. This alone resolves a meaningful share of ignored
                demands, because it signals you're actually prepared to
                follow through, not just asking again.
              </p>
              <ul>
                <li>Reference your original letter and its date.</li>
                <li>State plainly that this is your final attempt to resolve it directly.</li>
                <li>Name the specific action you'll take and by when.</li>
                <li>Send it the same way as the original — certified mail with return receipt — so you have proof.</li>
              </ul>

              <h2 id="step-2">Step 2: Try Mediation</h2>
              <p>
                Mediation puts a neutral third party in the room to help
                both sides reach a voluntary agreement — faster and far
                cheaper than court, and available through many local bar
                associations, community dispute resolution centers, or
                small claims courts themselves (some require or offer it
                before a hearing). It's non-binding unless you both sign a
                written settlement at the end, so you lose nothing by
                trying it — you can still go to court afterward if it
                doesn't work out.
              </p>

              <AdUnit position="mid-2" />

              <h2 id="step-3">Step 3: File in Small Claims Court</h2>
              <p>
                If the amount fits your state's limit, small claims court
                is usually the most direct path — no lawyer required, filing
                fees typically $30&ndash;$100, and a hearing date generally
                within a couple of months. Your ignored demand letter
                actually helps here: it shows the judge you tried to
                resolve things reasonably before filing. See our{" "}
                <Link href="/self-help-guides/small-claims-court-guide/">
                  complete small claims court guide
                </Link>{" "}
                for the full filing process, and check your exact dollar
                limit with our{" "}
                <Link href="/calculators/small-claims-limit/">
                  Small Claims Limit Calculator
                </Link>
                .
              </p>

              <h2 id="step-4">Step 4: Escalate to an Attorney or Collections</h2>
              <p>
                For amounts above your small claims limit, or disputes with
                real legal complexity, an attorney demand letter carries
                more weight than a self-written one and signals genuine
                litigation risk. For straightforward unpaid business debts,
                a commercial collections agency working on contingency
                (typically 10&ndash;25% of what's recovered) can be more
                cost-effective than legal fees, since you only pay if they
                actually collect.
              </p>

              <h2 id="watch-the-clock">Don&rsquo;t Lose Track of the Statute of Limitations</h2>
              <p>
                Every stage above takes time, and your state's statute of
                limitations for the underlying claim (commonly 3&ndash;6
                years for written contracts, but it varies significantly by
                state and claim type) keeps running the entire time you're
                negotiating — it doesn't pause just because you sent a
                letter. Don't let months of back-and-forth quietly eat into
                a deadline you'll need if this ends up in court.
              </p>

              <h2 id="faq">Frequently Asked Questions</h2>
            </div>

            <FAQAccordion items={faqs} />

            <div className="mt-10">
              <VerdictBox id="bottom-line">
                <p>
                  An ignored demand letter isn't a wall — it's a fork in the
                  road, and every path from here is a normal, well-worn
                  legal process: a sharper Final Notice, mediation, small
                  claims court, or formal collections. Pick the one that
                  matches your amount and relationship with the other
                  party, and keep an eye on your statute of limitations the
                  entire way.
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
