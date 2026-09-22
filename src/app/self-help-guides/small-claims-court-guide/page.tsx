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

const article = getArticle("self-help-guides", "small-claims-court-guide")!;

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
  { id: "what-qualifies", text: "What Qualifies for Small Claims" },
  { id: "before-filing", text: "Before You File: Send a Demand Letter" },
  { id: "six-steps", text: "The 6-Step Filing Process" },
  { id: "costs-timeline", text: "Costs & Timeline" },
  { id: "preparing", text: "Preparing Your Case" },
  { id: "the-hearing", text: "What Happens at the Hearing" },
  { id: "after-judgment", text: "You Won — Now What? Collecting a Judgment" },
  { id: "if-you-lose", text: "Can You Appeal?" },
  { id: "faq", text: "Frequently Asked Questions" },
  { id: "bottom-line", text: "The Bottom Line" },
];

const faqs = [
  {
    question: "Do I need a lawyer for small claims court?",
    answer:
      "No — and in a growing number of states, lawyers aren't even allowed to represent either side in small claims court specifically because the system is designed for people to represent themselves. Even where attorneys are permitted, most people handle their own small claims case without one, since the dollar amounts usually don't justify legal fees.",
  },
  {
    question: "What if the other party doesn't show up?",
    answer:
      "If the defendant was properly served and doesn't appear, you can typically win by \"default judgment\" as long as you present enough evidence to support your claim — the judge usually still wants to see basic proof, not just an empty chair. Bring your evidence to the hearing regardless of whether you expect the other side to show.",
  },
  {
    question: "What if I can't afford the filing fee?",
    answer:
      "Every state's court system offers a fee waiver (sometimes called \"in forma pauperis\" status) for plaintiffs who meet a low-income threshold or receive public benefits. Ask the court clerk for the fee waiver form when you file — you don't need a lawyer to request one.",
  },
  {
    question: "Can a business sue in small claims court?",
    answer:
      "Yes, in most states, though some cap how many small claims cases a business can file per year to prevent debt collectors from using the court as a mass-filing tool, and a few states set a lower dollar limit specifically for business plaintiffs versus individuals.",
  },
  {
    question: "What happens if I lose?",
    answer:
      "You generally owe nothing beyond your own filing costs — small claims court rarely awards the losing side's attorney fees (since most people don't have any) — unless a specific statute in your case type allows fee-shifting. Whether you can appeal, and to what court, varies significantly by state; see the appeals section below.",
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
                "Small claims court is designed for self-representation — filing fees typically run $30–$100, and most states resolve cases within 30–70 days of filing.",
                "The process is the same everywhere in outline: verify your claim qualifies, send a demand letter, file, serve the defendant, then attend a hearing.",
                "Winning a judgment doesn't guarantee payment — collection is a separate step, and roughly a third of small claims judgments are never fully collected without further action.",
              ]}
            />

            <AdUnit position="hero" />

            <div className="article-prose">
              <p>
                Small claims court exists for exactly this situation:
                someone owes you money, it's not worth hiring a lawyer to
                get it, but it's too much to just write off. The process is
                deliberately simplified — no formal rules of evidence in
                most courts, no attorney required, and forms written for
                people who've never set foot in a courtroom. Here's exactly
                how it works, start to finish.
              </p>

              <h2 id="what-qualifies">What Qualifies for Small Claims</h2>
              <p>
                Small claims courts generally hear disputes over money — not
                requests for someone to <em>do</em> something (an
                &ldquo;injunction&rdquo;) or complex claims involving
                multiple legal theories. Common, well-suited cases include:
              </p>
              <ul>
                <li>Unpaid invoices or freelance work</li>
                <li>Security deposits landlords won't return</li>
                <li>Property damage (a car accident, a broken lease item)</li>
                <li>Bounced checks or breach of a simple written or verbal contract</li>
                <li>Unpaid personal loans between individuals</li>
              </ul>
              <p>
                Every state sets its own dollar ceiling — from $2,500 in
                Kentucky up to $25,000 in Tennessee and Delaware. Use our{" "}
                <Link href="/calculators/small-claims-limit/">
                  Small Claims Limit Calculator
                </Link>{" "}
                to check your state's exact number and court name before
                you do anything else — if your claim exceeds the limit, you
                can usually still choose to waive the excess and sue for the
                maximum, or file in regular civil court instead.
              </p>

              <h2 id="before-filing">Before You File: Send a Demand Letter</h2>
              <p>
                Most courts don't legally require a demand letter before
                filing, but several practical reasons make it worth doing
                anyway: it sometimes resolves the dispute without a filing
                fee at all, and if the case does go to a hearing, showing
                the judge you made a documented, reasonable attempt to
                resolve things first makes you look organized and
                good-faith by comparison. Use our{" "}
                <Link href="/legal-templates/demand-letter-template/">
                  free demand letter generator
                </Link>{" "}
                to create one in a couple of minutes.
              </p>

              <AdUnit position="mid-1" />

              <h2 id="six-steps">The 6-Step Filing Process</h2>
              <ol>
                <li>
                  <strong>Confirm your claim qualifies</strong> — right
                  dollar amount, right type of dispute, and filed in the
                  correct county (usually where the defendant lives or does
                  business, or where the incident happened).
                </li>
                <li>
                  <strong>Send a demand letter</strong> and give a
                  reasonable deadline (10–14 days is standard) before moving
                  forward.
                </li>
                <li>
                  <strong>Fill out your state's small claims form</strong> —
                  every state has its own, usually available free from the
                  court clerk's website. You'll state who you're suing,
                  why, and how much.
                </li>
                <li>
                  <strong>File with the court clerk</strong> and pay the
                  filing fee (typically $30–$100, scaled to your claim
                  amount). Ask about a fee waiver if cost is a barrier.
                </li>
                <li>
                  <strong>Serve the defendant</strong> — formally deliver
                  the court papers, following your state's exact rules
                  (often via sheriff, professional process server, or
                  certified mail through the clerk). You generally cannot
                  serve the papers yourself.
                </li>
                <li>
                  <strong>Attend your hearing</strong> on the date the court
                  assigns — typically 30 to 70 days after filing depending
                  on the court's docket.
                </li>
              </ol>

              <h2 id="costs-timeline">Costs &amp; Timeline</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Typical Range</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Filing fee</td>
                      <td>$30–$100, scaled by claim amount</td>
                    </tr>
                    <tr>
                      <td>Service of process</td>
                      <td>$0 (certified mail via clerk) to $75+ (professional process server)</td>
                    </tr>
                    <tr>
                      <td>Time to hearing</td>
                      <td>30–70 days from filing, court-dependent</td>
                    </tr>
                    <tr>
                      <td>Hearing length</td>
                      <td>Often 10–20 minutes per case</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <AdUnit position="mid-2" />

              <h2 id="preparing">Preparing Your Case</h2>
              <p>
                Small claims judges decide cases on evidence, not
                eloquence. Bring:
              </p>
              <ul>
                <li>
                  <strong>Every relevant document</strong> — contracts,
                  invoices, texts, emails, receipts — organized and copied
                  (bring 2 extra copies: one for the defendant, one for the
                  judge).
                </li>
                <li>
                  <strong>Photos</strong>, if relevant (property damage,
                  a unit's condition, defective goods).
                </li>
                <li>
                  <strong>A one-page written timeline</strong> of events in
                  order — judges routinely say this is the single most
                  useful thing a self-represented party can bring.
                </li>
                <li>
                  <strong>Witnesses</strong>, if anyone else observed the
                  relevant events, ideally in person rather than a written
                  statement.
                </li>
              </ul>

              <h2 id="the-hearing">What Happens at the Hearing</h2>
              <p>
                Small claims hearings are informal compared to regular
                court — many don't follow formal rules of evidence, and
                judges routinely ask questions directly rather than waiting
                for a polished presentation. Expect to: state your case
                briefly and chronologically, present your documents when
                asked, answer the judge's questions directly, and let the
                other side respond. Most rulings are issued the same day or
                mailed shortly after.
              </p>

              <h2 id="after-judgment">You Won — Now What? Collecting a Judgment</h2>
              <p>
                Here's what surprises a lot of first-time filers: winning
                doesn't automatically produce a check. A judgment is a
                legal declaration that you're owed the money — actually
                collecting it is a separate process if the defendant
                doesn't pay voluntarily. Depending on your state, your
                options can include:
              </p>
              <ul>
                <li>
                  <strong>Wage garnishment</strong> — a portion of the
                  debtor's paycheck redirected to you, within federal and
                  state limits.
                </li>
                <li>
                  <strong>Bank account levy</strong> — seizing funds
                  directly from a known bank account.
                </li>
                <li>
                  <strong>Property lien</strong> — attaching the judgment to
                  real estate the debtor owns, collected if/when it's sold
                  or refinanced.
                </li>
              </ul>
              <p>
                These collection tools generally require additional court
                paperwork beyond the original judgment — the clerk's office
                can usually point you to the right forms.
              </p>

              <h2 id="if-you-lose">Can You Appeal?</h2>
              <p>
                Appeal rights in small claims vary more than almost any
                other part of the process. Some states allow either side to
                appeal for a completely new trial (&ldquo;trial de
                novo&rdquo;) in a higher court; others sharply limit or
                bar the original plaintiff from appealing while still
                allowing the defendant to; a few don't allow appeals on the
                facts at all, only on a legal error. Check your specific
                state's small claims rules — this is one area where a
                generic national answer isn't reliable enough to act on.
              </p>

              <h2 id="faq">Frequently Asked Questions</h2>
            </div>

            <FAQAccordion items={faqs} />

            <div className="mt-10">
              <VerdictBox id="bottom-line">
                <p>
                  Small claims court is built to be navigated without a
                  lawyer — the process is the same six steps everywhere,
                  and most of the work is organization, not legal skill.
                  Start with a demand letter, confirm your state's limit
                  with our{" "}
                  <Link href="/calculators/small-claims-limit/">
                    calculator
                  </Link>
                  , and bring a clean, chronological set of documents to the
                  hearing. Just remember that winning and collecting are
                  two separate steps — plan for both.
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
