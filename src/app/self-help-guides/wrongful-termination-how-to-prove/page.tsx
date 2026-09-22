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

const article = getArticle("self-help-guides", "wrongful-termination-how-to-prove")!;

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
  { id: "unfair-vs-illegal", text: "Unfair Isn't the Same as Illegal" },
  { id: "five-categories", text: "The 5 Categories of Wrongful Termination" },
  { id: "how-proof-works", text: "How Proof Actually Works" },
  { id: "evidence-checklist", text: "Evidence Checklist" },
  { id: "eeoc-timeline", text: "The EEOC Process & Deadlines" },
  { id: "right-to-sue", text: "The Right-to-Sue Letter & 90-Day Clock" },
  { id: "what-not-to-do", text: "What Not to Do" },
  { id: "faq", text: "Frequently Asked Questions" },
  { id: "bottom-line", text: "The Bottom Line" },
];

const faqs = [
  {
    question: "My employer said I was fired for performance, but I think it's retaliation. Which one is true?",
    answer:
      "It can legally be both stated reasons and still be illegal if retaliation was a real factor in the decision — this is called \"mixed motive.\" A sudden negative performance narrative that appears only after you engaged in protected activity (filed a complaint, requested leave, reported a violation) is itself a common pattern in retaliation cases, especially if your prior reviews were positive.",
  },
  {
    question: "Do I have to file with the EEOC before I can sue?",
    answer:
      "For most federal discrimination and retaliation claims (Title VII, ADA, ADEA), yes — you must file an EEOC charge first and receive a \"right-to-sue\" letter before filing in federal court. Some claims, like certain public-policy wrongful termination claims or straightforward wage violations, don't require this step and can go straight to state court.",
  },
  {
    question: "What if I signed a severance agreement — can I still sue?",
    answer:
      "It depends entirely on what the agreement says. Many severance agreements include a release of claims, which can waive your right to sue over anything that happened before you signed it — but a poorly drafted release, one signed under pressure without adequate time to review, or one that doesn't meet specific legal requirements (like the extra protections required for waiving age-discrimination claims) can sometimes be challenged. Have any severance agreement reviewed before signing if you suspect a claim.",
  },
  {
    question: "How much is a wrongful termination case actually worth?",
    answer:
      "There's no universal number — value depends on lost wages (back pay and, in some cases, front pay for future lost earnings), emotional distress damages, and whether punitive damages or statutory caps apply under the specific law involved. Federal discrimination claims under Title VII, for instance, cap combined compensatory and punitive damages based on employer size, ranging from $50,000 to $300,000, separate from back pay.",
  },
  {
    question: "Can I be fired while on FMLA leave?",
    answer:
      "You can be fired for reasons unrelated to the leave — a legitimate layoff or documented performance issue that would have happened regardless. What's illegal is being fired *because* you took FMLA leave, or an employer failing to reinstate you to the same or an equivalent position afterward without a legitimate, unrelated reason.",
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
                "Being fired unfairly and being fired illegally are different things — at-will employment means no reason is required, but a prohibited reason (discrimination, retaliation, refusing an illegal order) is still off-limits.",
                "Most retaliation and discrimination claims require filing an EEOC charge within 180 days (300 in states with their own anti-discrimination agency) before you can sue.",
                "Timing is often the strongest evidence you have — courts treat a termination that follows closely after a protected action (a complaint, a leave request) as meaningful circumstantial proof, even without a \"smoking gun\" statement.",
              ]}
            />

            <AdUnit position="hero" />

            <div className="article-prose">
              <p>
                Getting fired feels unjust more often than it's actually
                illegal — and that gap causes a lot of wasted energy in
                both directions: people who had a real claim and never
                pursued it because they assumed &ldquo;at-will means
                anything goes,&rdquo; and people who spend months building
                a case around a firing that, however unfair it felt, simply
                wasn't unlawful. Here's how to tell the difference and, if
                it is the former, how proof actually works.
              </p>

              <h2 id="unfair-vs-illegal">Unfair Isn't the Same as Illegal</h2>
              <p>
                Every state except Montana follows at-will employment: your
                employer can fire you without giving a reason at all. That
                remains true even when the firing feels arbitrary,
                ungrateful, or poorly timed. What makes a termination{" "}
                <strong>wrongful</strong> in the legal sense is firing you{" "}
                <em>because of</em> a specific reason the law puts off
                limits — not the absence of a good reason.
              </p>

              <h2 id="five-categories">The 5 Categories of Wrongful Termination</h2>
              <ol>
                <li>
                  <strong>Discrimination</strong> — fired because of race,
                  color, sex, religion, national origin, disability, age
                  (40+), pregnancy, or genetic information, under Title VII,
                  the ADA, the ADEA, and similar state laws.
                </li>
                <li>
                  <strong>Retaliation</strong> — fired for reporting
                  discrimination or harassment, filing a workers'
                  compensation claim, reporting a safety violation, or
                  participating in an investigation.
                </li>
                <li>
                  <strong>Violation of public policy</strong> — fired for
                  refusing to break the law, for serving on a jury or
                  voting, for filing a workers' comp claim, or for
                  whistleblowing on illegal conduct.
                </li>
                <li>
                  <strong>Breach of contract</strong> — fired in violation
                  of an actual employment contract, or in some states, an{" "}
                  <em>implied</em> contract created by consistent employee
                  handbook promises or verbal assurances of job security.
                </li>
                <li>
                  <strong>FMLA/leave-related retaliation</strong> — fired
                  for taking legally protected family, medical, or (in some
                  states) paid sick leave, or not reinstated to an
                  equivalent role after qualifying leave without a
                  legitimate, unrelated reason.
                </li>
              </ol>

              <AdUnit position="mid-1" />

              <h2 id="how-proof-works">How Proof Actually Works</h2>
              <p>
                Discrimination and retaliation cases are rarely proven with
                a direct admission (&ldquo;I'm firing you because you're
                pregnant&rdquo;). Almost all real cases are built on
                circumstantial evidence, and courts have a well-established
                three-part framework for retaliation specifically:
              </p>
              <ul>
                <li>
                  You engaged in a <strong>protected activity</strong>{" "}
                  (filed a complaint, requested leave, reported a
                  violation).
                </li>
                <li>
                  Your employer took an <strong>adverse action</strong>{" "}
                  against you (termination, demotion, a sudden schedule cut).
                </li>
                <li>
                  There's a <strong>causal link</strong> between the two.
                </li>
              </ul>
              <p>
                <strong>Timing is the single most persuasive piece of
                circumstantial evidence</strong> most people actually have.
                Courts have long recognized that close timing between a
                protected activity and the adverse action supports an
                inference of retaliation on its own — termination within
                days of a complaint is very strong evidence; within a few
                weeks is still meaningful. Importantly, you don't have to
                win the underlying discrimination claim to win a retaliation
                claim based on how you were treated for raising it.
              </p>

              <h2 id="evidence-checklist">Evidence Checklist</h2>
              <p>
                Start gathering this the moment you suspect something is
                wrong — memories fade and access to records disappears fast
                after termination:
              </p>
              <ul>
                <li>Exact dates and quotes from relevant conversations, written down as soon as possible after they happen.</li>
                <li>Copies of performance reviews — especially if you had good reviews before a sudden negative turn.</li>
                <li>Emails, texts, and Slack/Teams messages referencing the issue.</li>
                <li>Your HR complaint (if any) and how — or whether — it was addressed.</li>
                <li>Names of coworkers who witnessed relevant events or were treated differently in a comparable situation.</li>
                <li>Your termination letter or any documented reason given.</li>
              </ul>

              <AdUnit position="mid-2" />

              <h2 id="eeoc-timeline">The EEOC Process &amp; Deadlines</h2>
              <p>
                For discrimination and retaliation claims under federal
                law, you generally must file a charge with the{" "}
                <strong>Equal Employment Opportunity Commission (EEOC)</strong>{" "}
                before you can sue in court.
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Step</th>
                      <th>Deadline</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>File an EEOC charge</td>
                      <td>180 days from the adverse action (extended to 300 days in most states, which have their own fair employment agency)</td>
                    </tr>
                    <tr>
                      <td>EEOC investigation</td>
                      <td>No fixed deadline — can take months; you can request a right-to-sue letter after 180 days even if it's still pending</td>
                    </tr>
                    <tr>
                      <td>File suit after receiving a right-to-sue letter</td>
                      <td>90 days — a hard federal deadline</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Missing the initial 180/300-day window to file a charge
                generally bars a federal discrimination claim entirely — this
                is one of the least forgiving deadlines in employment law,
                so don't wait to start the process even while you're still
                weighing whether to pursue it.
              </p>

              <h2 id="right-to-sue">The Right-to-Sue Letter &amp; 90-Day Clock</h2>
              <p>
                After investigating (or after you request it, once 180 days
                have passed), the EEOC issues a{" "}
                <strong>Notice of Right to Sue</strong>. This isn't a
                ruling on the merits — it's the procedural green light that
                lets you file your own lawsuit in federal court. Once you
                receive it, you have exactly{" "}
                <strong>90 days</strong> to file suit, or you generally lose
                the right to bring that federal claim at all.
              </p>

              <h2 id="what-not-to-do">What Not to Do</h2>
              <ul>
                <li>
                  <strong>Don't sign anything on the spot</strong> —
                  especially a severance agreement with a release of
                  claims. Ask for time to review it.
                </li>
                <li>
                  <strong>Don't wait to document</strong> — details you're
                  certain you'll remember tend to blur within weeks.
                </li>
                <li>
                  <strong>Don't post about it publicly</strong> before
                  talking to an attorney — statements you make can
                  sometimes be used against you, and venting on social media
                  rarely helps a legal claim.
                </li>
              </ul>

              <h2 id="faq">Frequently Asked Questions</h2>
            </div>

            <FAQAccordion items={faqs} />

            <div className="mt-10">
              <VerdictBox id="bottom-line">
                <p>
                  At-will employment sets a low bar for employers, but it's
                  not a blank check. If your termination followed closely
                  after a complaint, a leave request, or a report of
                  something illegal, that timing is real evidence — start
                  documenting immediately, and don't let the 180/300-day
                  EEOC deadline pass while you're still deciding what to do.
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
