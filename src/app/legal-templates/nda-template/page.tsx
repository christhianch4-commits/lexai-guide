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

const article = getArticle("legal-templates", "nda-template")!;

export const metadata: Metadata = {
  title: { absolute: article.seoTitle },
  description: article.metaDescription,
  alternates: { canonical: article.href },
};

const faqs = [
  {
    question: "What's the difference between a mutual and a unilateral NDA?",
    answer:
      "A unilateral (one-way) NDA protects information flowing from only one party to the other — typical when a company shares information with a vendor who shares nothing sensitive back. A mutual NDA protects information both parties share with each other, common in partnership discussions, M&A due diligence, or any negotiation where both sides reveal sensitive details.",
  },
  {
    question: "Can an NDA really last forever?",
    answer:
      "For ordinary business information, courts generally favor a fixed, reasonable term — commonly 1 to 5 years — over an indefinite obligation, and may refuse to enforce an unreasonably long or perpetual term. Genuine trade secrets are the exception: since trade secret protection itself has no expiration as long as the information stays secret, an NDA can reasonably require indefinite confidentiality specifically for that narrower category.",
  },
  {
    question: "Do I legally have to include the whistleblower notice?",
    answer:
      "If the NDA is with an employee, contractor, or consultant and governs trade secrets or confidential information, yes — federal law requires it. Skipping it doesn't void the NDA, but it does cost the employer the ability to recover exemplary (double) damages and attorney's fees in a later trade secret misappropriation suit against that person, under 18 U.S.C. § 1833(b)(3)(C).",
  },
  {
    question: "Is a verbal agreement to keep something confidential enforceable?",
    answer:
      "It can be, but it's far harder to prove and enforce than a written NDA, since courts need to determine the exact scope of what was agreed. If confidentiality genuinely matters, put it in writing before, not after, sharing the sensitive information.",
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
          <LegalDisclaimer text="This is a general mutual NDA template suited to everyday business discussions. For NDAs tied to a major transaction, a technology license, or significant trade secrets, have the final version reviewed by an attorney." />
        </div>

        <div className="mt-10 max-w-2xl">
          <AdUnit position="hero" />
        </div>

        <div className="article-prose mt-4 max-w-2xl">
          <h2>Mutual vs. Unilateral: Which Do You Need?</h2>
          <p>
            A <strong>unilateral NDA</strong> protects information flowing
            one direction only — you're sharing something sensitive, and
            the other party isn't. A <strong>mutual NDA</strong> protects
            both sides, appropriate whenever each party will reveal
            something confidential during the discussion — the template
            below is mutual, which covers the more common case and can be
            trivially adapted to one-way use.
          </p>

          <h2>The Clause Most Templates Get Wrong: Exclusions</h2>
          <p>
            An NDA's enforceability rests heavily on how precisely it
            defines confidential information — and just as importantly,
            what it <em>excludes</em>. Courts routinely refuse to enforce
            NDAs that are vague or overbroad. Standard, expected exclusions
            include information that was already known to the receiving
            party, becomes public through no fault of theirs, is
            independently developed without reference to the shared
            information, or is received legitimately from a third party.
            Skipping these exclusions doesn't make your NDA stronger — it
            makes it more likely to be challenged as unreasonable.
          </p>

          <div className="mt-6 max-w-2xl">
            <AdUnit position="mid-1" />
          </div>

          <h2>Mutual NDA Template</h2>
          <div className="not-prose rounded-lg border border-mist bg-paper-raised p-6 font-mono text-[13px] leading-relaxed text-ink md:p-8">
            <p className="font-semibold">MUTUAL NON-DISCLOSURE AGREEMENT</p>
            <p className="mt-3">
              This Mutual Non-Disclosure Agreement (&ldquo;Agreement&rdquo;)
              is entered into as of [DATE] between [PARTY A NAME] and
              [PARTY B NAME] (each a &ldquo;Party,&rdquo; together the
              &ldquo;Parties&rdquo;).
            </p>
            <p className="mt-3">
              <strong>1. Purpose.</strong> The Parties wish to discuss
              [DESCRIBE PURPOSE, e.g., &ldquo;a potential business
              partnership&rdquo;] (the &ldquo;Purpose&rdquo;), during
              which each Party may disclose confidential information to
              the other.
            </p>
            <p className="mt-3">
              <strong>2. Confidential Information.</strong> &ldquo;Confidential
              Information&rdquo; means any non-public information
              disclosed by either Party, whether written, oral, or
              observed, relating to the disclosing Party&rsquo;s business,
              technology, or plans.
            </p>
            <p className="mt-3">
              <strong>3. Exclusions.</strong> Confidential Information does
              not include information that: (a) was already known to the
              receiving Party without an obligation of confidentiality; (b)
              is or becomes publicly available through no fault of the
              receiving Party; (c) is independently developed without
              reference to the disclosing Party's Confidential Information;
              or (d) is rightfully received from a third party without
              breach of any confidentiality obligation.
            </p>
            <p className="mt-3">
              <strong>4. Obligations.</strong> Each Party shall (a) use the
              other's Confidential Information solely for the Purpose, (b)
              not disclose it to third parties without prior written
              consent, and (c) protect it with at least the same degree of
              care it uses for its own confidential information, and no
              less than reasonable care.
            </p>
            <p className="mt-3">
              <strong>5. Term.</strong> This Agreement's confidentiality
              obligations remain in effect for [NUMBER] years from the
              date of disclosure of the relevant Confidential Information.
            </p>
            <p className="mt-3">
              <strong>6. Whistleblower Notice (18 U.S.C. § 1833(b)).</strong>{" "}
              Notwithstanding any other provision of this Agreement, an
              individual shall not be held criminally or civilly liable
              under any federal or state trade secret law for disclosing a
              trade secret that is made in confidence to a federal, state,
              or local government official, or to an attorney, solely for
              the purpose of reporting or investigating a suspected
              violation of law, or in a court filing made under seal.
            </p>
            <p className="mt-3">
              <strong>7. Return of Materials.</strong> Upon request, each
              Party shall return or destroy the other's Confidential
              Information.
            </p>
            <p className="mt-3">
              <strong>8. Governing Law.</strong> This Agreement is governed
              by the laws of the State of [STATE].
            </p>
            <p className="mt-3">
              <strong>Signatures:</strong> _________________________
              (Party A) &nbsp;&nbsp; Date: _________
            </p>
            <p className="mt-1">
              _________________________ (Party B) &nbsp;&nbsp; Date:
              _________
            </p>
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            The whistleblower notice clause (Section 6) is a federal
            requirement whenever an NDA covers trade secrets in an
            agreement with an employee, contractor, or consultant —
            leaving it out doesn't void the NDA, but it does forfeit
            enhanced damages in a later misappropriation suit against that
            person.
          </p>

          <div className="mt-6 max-w-2xl">
            <AdUnit position="mid-2" />
          </div>

          <h2>When a Short, Simple NDA Is Enough</h2>
          <p>
            For routine conversations — an early product demo, a casual
            partnership discussion — the template above is generally
            sufficient. Reach for a more heavily negotiated, attorney-drafted
            NDA when real trade secrets, a pending transaction, or
            significant IP are involved, since the stakes justify the extra
            precision.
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
