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

const article = getArticle("legal-templates", "llc-operating-agreement")!;

export const metadata: Metadata = {
  title: { absolute: article.seoTitle },
  description: article.metaDescription,
  alternates: { canonical: article.href },
};

const faqs = [
  {
    question: "My state doesn't require an operating agreement — do I still need one?",
    answer:
      "Yes, functionally. Most states don't legally require one, but that's different from not needing one. Without a written operating agreement, courts and banks have less evidence that your LLC is genuinely operated as a separate entity from you personally — which is exactly the evidence that matters if your liability protection is ever challenged.",
  },
  {
    question: "Is this really necessary for a single-member LLC with no employees?",
    answer:
      "Especially for a single-member LLC. Without other members or formal governance to point to, a single-member LLC can look, from the outside, indistinguishable from a sole proprietorship with extra paperwork. An operating agreement is one of the clearest pieces of evidence that you treated the LLC as a genuinely separate entity, which matters directly if a creditor or plaintiff ever tries to \"pierce the corporate veil\" and go after your personal assets.",
  },
  {
    question: "What's the real difference between member-managed and manager-managed?",
    answer:
      "Member-managed means all owners participate directly in running the business — this is the default in most states unless you specify otherwise. Manager-managed appoints one or more managers (who may or may not also be members) to handle daily operations, while other members stay passive investors. For a single-member LLC, the practical difference is small, but formally naming a manager can make succession planning easier if you become unable to run the business yourself.",
  },
  {
    question: "Do I need to file this with the state?",
    answer:
      "No — unlike your Articles of Organization, an operating agreement is generally an internal document you keep with your business records, not something filed with the state. Some states specifically require it be in writing and kept on file at the business, even though it isn't submitted to a state agency.",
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
          <LegalDisclaimer text="This template covers standard single- and multi-member LLC arrangements. For LLCs with outside investors, complex profit-sharing, or multiple asset classes, have the final agreement reviewed by a business attorney." />
        </div>

        <div className="mt-10 max-w-2xl">
          <AdUnit position="hero" />
        </div>

        <div className="article-prose mt-4 max-w-2xl">
          <h2>The Document Your State Probably Doesn&rsquo;t Require</h2>
          <p>
            Most states don&rsquo;t legally require an LLC to have a
            written operating agreement — which leads a lot of owners,
            especially single-member LLCs, to skip it entirely. That's a
            mistake, and here's the specific reason why.
          </p>

          <h2>Why It Matters: Piercing the Corporate Veil</h2>
          <p>
            The whole point of forming an LLC is liability protection —
            keeping your personal assets separate from business debts and
            lawsuits. Courts can undo that protection through a doctrine
            called <strong>&ldquo;piercing the corporate veil&rdquo;</strong>{" "}
            when an LLC isn&rsquo;t actually operated as a separate entity
            — when it looks, in practice, like the owner's personal
            finances with a different name on the letterhead. A written
            operating agreement is one of the clearest pieces of evidence
            that your LLC has real governing structure, distinct from you
            personally — this matters just as much, arguably more, for a
            single-member LLC that has no other owners or formal meetings
            to point to as evidence of separateness.
          </p>

          <div className="mt-6 max-w-2xl">
            <AdUnit position="mid-1" />
          </div>

          <h2>Member-Managed vs. Manager-Managed</h2>
          <p>
            <strong>Member-managed</strong> is the default in most states:
            every owner participates directly in running the business.{" "}
            <strong>Manager-managed</strong> designates one or more
            managers (who may or may not be owners) to handle daily
            operations while other members stay passive investors, with
            owners retaining a vote only on major structural decisions like
            a merger or dissolution. For a single-member LLC the practical
            difference is minor day-to-day, but naming a formal manager can
            simplify succession if you're ever unable to run the business
            yourself.
          </p>

          <h2>LLC Operating Agreement Template</h2>
          <div className="not-prose rounded-lg border border-mist bg-paper-raised p-6 font-mono text-[13px] leading-relaxed text-ink md:p-8">
            <p className="font-semibold">LLC OPERATING AGREEMENT</p>
            <p className="mt-3">
              This Operating Agreement (&ldquo;Agreement&rdquo;) of
              [LLC NAME], LLC (the &ldquo;Company&rdquo;), a [STATE]
              limited liability company, is entered into as of [DATE] by
              its Member(s): [MEMBER NAME(S) AND OWNERSHIP PERCENTAGE(S)].
            </p>
            <p className="mt-3">
              <strong>1. Formation.</strong> The Company was formed by
              filing Articles of Organization with the [STATE] Secretary of
              State on [DATE].
            </p>
            <p className="mt-3">
              <strong>2. Management.</strong> The Company shall be
              [MEMBER-MANAGED / MANAGER-MANAGED]. [If manager-managed:
              [MANAGER NAME] shall serve as Manager, with authority over
              day-to-day operations.]
            </p>
            <p className="mt-3">
              <strong>3. Capital Contributions.</strong> Each Member has
              contributed the following to the Company: [DESCRIBE
              CONTRIBUTIONS — cash, property, services].
            </p>
            <p className="mt-3">
              <strong>4. Profit &amp; Loss Distribution.</strong> Profits
              and losses shall be allocated among Members in proportion to
              their ownership percentages, unless otherwise agreed in
              writing.
            </p>
            <p className="mt-3">
              <strong>5. Voting.</strong> [Major decisions require unanimous
              consent / a majority vote based on ownership percentage —
              DESCRIBE YOUR STRUCTURE].
            </p>
            <p className="mt-3">
              <strong>6. Transfer of Membership Interest.</strong> No
              Member may transfer their membership interest without the
              written consent of [all other Members / a majority of
              Members], except to an immediate family member or trust for
              estate planning purposes.
            </p>
            <p className="mt-3">
              <strong>7. Dissolution.</strong> The Company may be dissolved
              upon [unanimous written consent of the Members / an event
              specified in the Articles of Organization / operation of
              law].
            </p>
            <p className="mt-3">
              <strong>8. Limitation of Liability.</strong> No Member shall
              be personally liable for the debts, obligations, or
              liabilities of the Company solely by reason of being a
              Member.
            </p>
            <p className="mt-3">
              <strong>9. Governing Law.</strong> This Agreement is governed
              by the laws of the State of [STATE].
            </p>
            <p className="mt-3">
              <strong>Signature(s):</strong> _________________________
              (Member) &nbsp;&nbsp; Date: _________
            </p>
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Keep the signed agreement with your business records — it
            generally isn&rsquo;t filed with the state, but should be
            available if your LLC status or liability protection is ever
            challenged.
          </p>

          <div className="mt-6 max-w-2xl">
            <AdUnit position="mid-2" />
          </div>

          <h2>Clauses Worth Extra Attention for Multi-Member LLCs</h2>
          <ul>
            <li>
              <strong>Voting thresholds</strong> — decide upfront whether
              major decisions need unanimous consent or a majority,
              before a real disagreement forces the question.
            </li>
            <li>
              <strong>Transfer restrictions</strong> — without them, a
              member could sell their stake to someone the other owners
              never agreed to work with.
            </li>
            <li>
              <strong>Buy-sell provisions</strong> — what happens if a
              member wants out, dies, or becomes incapacitated matters
              far more once you're actually facing it than it seems worth
              addressing in advance.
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
