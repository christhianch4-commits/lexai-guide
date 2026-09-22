import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ArticleMetaBar from "@/components/ui/ArticleMetaBar";
import LegalDisclaimer from "@/components/ui/LegalDisclaimer";
import AdUnit from "@/components/ui/AdUnit";
import FAQAccordion from "@/components/ui/FAQAccordion";
import RelatedArticles from "@/components/article/RelatedArticles";
import JsonLd from "@/components/seo/JsonLd";
import { getArticle, ARTICLES } from "@/lib/articles";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

const article = getArticle("legal-templates", "cease-and-desist-letter")!;

export const metadata: Metadata = {
  title: { absolute: article.seoTitle },
  description: article.metaDescription,
  alternates: { canonical: article.href },
};

const faqs = [
  {
    question: "Is a cease and desist letter legally binding?",
    answer:
      "No. It's a private notice, not a court order — the recipient faces no direct legal penalty for ignoring it. Its power comes from what it signals (you're serious enough to document the issue and potentially escalate) and from the paper trail it creates, not from any built-in legal force. A cease and desist order, by contrast, is issued by a court or agency and is legally enforceable.",
  },
  {
    question: "Do I need a lawyer to send one?",
    answer:
      "No — anyone can send a cease and desist letter, and it's not a court filing. That said, a letter sent on an attorney's letterhead is often taken more seriously, since it signals a credible willingness to escalate to litigation if needed. For straightforward situations, a clear, well-documented letter from you is often enough.",
  },
  {
    question: "What happens if they ignore it?",
    answer:
      "Nothing automatic — there's no built-in penalty. Your options from there depend on the underlying issue: for IP infringement, you might pursue a formal infringement claim or DMCA takedown; for harassment or defamation, you might pursue a civil suit or, in serious cases involving threats, a restraining order or police report; for a contract issue, small claims court or a lawsuit.",
  },
  {
    question: "How long should I give them to respond?",
    answer:
      "There's no legal requirement — the deadline is entirely up to you. Most letters give 5 to 30 days, calibrated to the severity and urgency of the situation. Ongoing harassment might warrant a shorter window; a slow-moving IP dispute might reasonably allow more time.",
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
          <LegalDisclaimer text="This template covers straightforward disputes like harassment, minor IP use, or a contract violation. For active litigation risk, serious IP infringement, or anything involving threats of violence, involve an attorney or law enforcement directly." />
        </div>

        <div className="mt-10 max-w-2xl">
          <AdUnit position="hero" />
        </div>

        <div className="article-prose mt-4 max-w-2xl">
          <h2>What a Cease and Desist Letter Actually Does</h2>
          <p>
            A cease and desist letter is a formal written demand that
            someone stop a specific harmful or unlawful activity —
            harassment, defamation, unauthorized use of your trademark or
            copyrighted work, or a violation of a contract term. It's
            typically the first serious step before litigation, and it
            works more often than people expect, simply because a
            documented, specific demand changes the calculus for the
            recipient.
          </p>

          <h2>Non-Binding Letter vs. Binding Court Order</h2>
          <p>
            This is the single most important distinction to understand
            before sending one:{" "}
            <strong>
              a cease and desist letter is not legally binding
            </strong>{" "}
            — there's no direct legal penalty if the recipient ignores it.
            A &ldquo;cease and desist <em>order</em>,&rdquo; by contrast, is
            issued by a court or government agency and carries real
            enforcement power — violating one can mean contempt of court,
            fines, or an injunction. Your letter is a private demand, not a
            court filing. Its value comes from what it signals and the
            paper trail it creates, not from built-in legal force.
          </p>

          <div className="mt-6 max-w-2xl">
            <AdUnit position="mid-1" />
          </div>

          <h2>Cease and Desist Letter Template</h2>
          <div className="not-prose rounded-lg border border-mist bg-paper-raised p-6 font-mono text-[13px] leading-relaxed text-ink md:p-8">
            <p>[YOUR NAME]<br />[YOUR ADDRESS]</p>
            <p className="mt-3">[DATE]</p>
            <p className="mt-3">[RECIPIENT NAME]<br />[RECIPIENT ADDRESS]</p>
            <p className="mt-3">Re: Demand to Cease and Desist [DESCRIBE ACTIVITY]</p>
            <p className="mt-3">Dear [RECIPIENT NAME],</p>
            <p className="mt-3">
              This letter demands that you immediately cease and desist
              from [DESCRIBE THE SPECIFIC CONDUCT — e.g., &ldquo;using the
              trademark [X] in connection with your business,&rdquo;
              &ldquo;contacting me by phone or in person,&rdquo; &ldquo;publishing
              false statements about me on [platform]&rdquo;].
            </p>
            <p className="mt-3">
              Specifically, on or around [DATE(S)], you [DESCRIBE WHAT
              HAPPENED, WITH DATES AND SPECIFICS]. This conduct
              [violates/infringes] [my rights under [describe: trademark,
              a specific agreement dated X, applicable harassment law,
              etc.]].
            </p>
            <p className="mt-3">
              I demand that you cease this conduct immediately and confirm
              in writing, within [NUMBER] days of this letter, that you
              will not continue. If I do not receive this confirmation, or
              if the conduct continues, I will pursue all available legal
              remedies, which may include [litigation / a formal complaint
              / referral to law enforcement], without further notice.
            </p>
            <p className="mt-3">
              This letter is sent without waiver of any rights or remedies,
              all of which are expressly reserved.
            </p>
            <p className="mt-3">Sincerely,</p>
            <p className="mt-3">[YOUR NAME]</p>
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Fill in the specifics precisely — vague accusations weaken the
            letter. Send it certified mail with return receipt requested so
            you have proof of delivery.
          </p>

          <div className="mt-6 max-w-2xl">
            <AdUnit position="mid-2" />
          </div>

          <h2>Common Uses</h2>
          <ul>
            <li>
              <strong>Harassment</strong> — repeated unwanted contact,
              online or in person.
            </li>
            <li>
              <strong>Defamation</strong> — false, damaging statements
              published as fact.
            </li>
            <li>
              <strong>IP infringement</strong> — unauthorized use of a
              trademark, copyrighted work, or trade secret.
            </li>
            <li>
              <strong>Contract violations</strong> — breach of a
              non-compete, confidentiality clause, or other specific
              contractual term.
            </li>
          </ul>

          <h2>If They Ignore It</h2>
          <p>
            There's no automatic consequence, so your next move depends on
            the underlying issue: a formal IP infringement claim or DMCA
            takedown request, a defamation lawsuit, a{" "}
            <Link href="/self-help-guides/small-claims-court-guide/">
              small claims filing
            </Link>{" "}
            for a contract dispute, or — for serious harassment involving
            threats — a restraining order or police report. The letter
            itself becomes useful evidence at that stage, showing you gave
            fair, documented notice first.
          </p>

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
