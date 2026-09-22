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

const article = getArticle("know-your-rights", "debt-collector-violations")!;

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
  { id: "the-law", text: "The Law: FDCPA & Regulation F" },
  { id: "who-covered", text: "Who the Law Covers" },
  { id: "ten-violations", text: "10 Things Collectors Can't Legally Do" },
  { id: "seven-in-seven", text: "The 7-in-7 Calling Rule" },
  { id: "validation-notice", text: "Your Right to Debt Validation" },
  { id: "what-to-do", text: "What to Do If You've Been Violated" },
  { id: "damages", text: "What You Can Recover" },
  { id: "reporting", text: "Where to Report a Violation" },
  { id: "faq", text: "Frequently Asked Questions" },
  { id: "bottom-line", text: "The Bottom Line" },
];

const faqs = [
  {
    question: "Does the FDCPA apply to the original creditor I owe money to?",
    answer:
      "Usually not. The FDCPA regulates third-party debt collectors and collection agencies — not the original creditor collecting its own debt in its own name. Some states have their own laws that extend similar protections to original creditors, so check your state's consumer protection statute if the caller is the company you originally borrowed from.",
  },
  {
    question: "Can a debt collector garnish my wages or sue me?",
    answer:
      "A collector can sue you to obtain a judgment, and if it wins, it can potentially garnish wages or levy a bank account depending on state law — but only after winning in court, not on its own authority. A threat to \"garnish your wages tomorrow\" without a judgment is itself a false-threat violation, since no garnishment can happen without a court order first.",
  },
  {
    question: "What if I actually owe the debt — do I still have these rights?",
    answer:
      "Yes, completely. The FDCPA protects how a debt is collected, regardless of whether the debt itself is valid or you genuinely owe it. Owing money doesn't waive your right to be free from harassment, threats, or deception during the collection process.",
  },
  {
    question: "Do I need a lawyer to sue a debt collector?",
    answer:
      "Not necessarily to file a complaint with the CFPB or FTC, which is free and doesn't require a lawyer. To sue for damages, many consumer-rights attorneys take FDCPA cases on contingency (no upfront fee) specifically because the statute makes the collector pay your attorney's fees if you win, which makes representation more accessible than most legal disputes.",
  },
  {
    question: "How long do I have to sue after a violation?",
    answer:
      "One year from the date of the violation, under 15 U.S.C. § 1692k(d). This is a hard deadline — courts have generally enforced it strictly, so don't sit on a violation if you're considering legal action.",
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
            { label: "Know Your Rights", href: "/know-your-rights/" },
            { label: article.title },
          ]}
        />

        <div className="grid gap-12 pb-20 lg:grid-cols-[220px_1fr]">
          <TableOfContents headings={headings} />

          <div className="min-w-0 max-w-3xl">
            <QuickAnswerBox
              points={[
                "The Fair Debt Collection Practices Act (15 U.S.C. § 1692) bans threats, harassment, deception, and specific calling behavior by third-party debt collectors — regardless of whether you actually owe the debt.",
                "Since 2021, CFPB Regulation F caps most collectors at 7 calls per debt in any 7-day period, and bans calling again for 7 days after you've had a phone conversation about that debt.",
                "You have 1 year from the violation to sue, and can recover up to $1,000 in statutory damages plus attorney's fees — even without proving you were financially harmed.",
              ]}
            />

            <AdUnit position="hero" />

            <div className="article-prose">
              <p>
                Getting a call from a debt collector is stressful enough
                without wondering whether what they just said or did was even
                legal. A lot of it isn&rsquo;t. Congress passed the{" "}
                <strong>Fair Debt Collection Practices Act (FDCPA)</strong> in
                1977 specifically because collection tactics had gotten
                abusive enough to warrant a federal law, and the{" "}
                <strong>Consumer Financial Protection Bureau (CFPB)</strong>{" "}
                has since layered on more specific rules through what&rsquo;s
                called Regulation F.
              </p>
              <p>
                None of this requires you to prove the debt is fake. It
                applies even if you owe every penny — it just governs{" "}
                <em>how</em> a collector is allowed to go about getting it.
              </p>

              <h2 id="the-law">The Law: FDCPA &amp; Regulation F</h2>
              <p>
                The FDCPA is codified at 15 U.S.C. § 1692 et seq. It&rsquo;s
                enforced by the CFPB and the Federal Trade Commission (FTC),
                and it&rsquo;s also privately enforceable — meaning you
                personally can sue a collector who violates it, without
                needing a government agency to act first.
              </p>
              <p>
                In 2021, the CFPB finalized <strong>Regulation F</strong> (12
                CFR Part 1006), the first major rule updating exactly how the
                FDCPA applies to phone calls, emails, and text messages. It
                added bright-line numeric limits — like the call-frequency
                rule below — that make some violations much easier to prove
                than the FDCPA&rsquo;s original, more general language.
              </p>

              <h2 id="who-covered">Who the Law Covers</h2>
              <p>
                This matters more than most people realize: the FDCPA
                generally applies to <strong>third-party debt collectors</strong>{" "}
                — collection agencies, debt buyers, and law firms that
                collect debts for others — not to the original creditor
                collecting its own debt under its own name.
              </p>
              <ul>
                <li>
                  <strong>Covered:</strong> Collection agencies, debt
                  buyers who purchased your account, and attorneys whose
                  primary business is debt collection.
                </li>
                <li>
                  <strong>Usually not covered by the FDCPA:</strong> Your
                  original bank, credit card issuer, hospital, or landlord
                  collecting a debt you owe directly to them — though many
                  states have their own laws (often modeled closely on the
                  FDCPA) that extend similar protections to original
                  creditors. Check your state consumer protection statute if
                  the caller is who you originally borrowed from.
                </li>
              </ul>

              <AdUnit position="mid-1" />

              <h2 id="ten-violations">10 Things Collectors Can&rsquo;t Legally Do</h2>
              <p>
                If a collector has done any of the following, they&rsquo;ve
                broken federal law:
              </p>
              <ol>
                <li>
                  <strong>Call before 8am or after 9pm</strong> your local
                  time, unless you&rsquo;ve specifically agreed to it.
                </li>
                <li>
                  <strong>Call you at work</strong> after you&rsquo;ve told
                  them (verbally or in writing) that your employer prohibits
                  personal calls, or after you&rsquo;ve simply asked them to
                  stop.
                </li>
                <li>
                  <strong>Use obscene, profane, or abusive language</strong>,
                  or threaten violence or harm to you, your property, or your
                  reputation.
                </li>
                <li>
                  <strong>Threaten arrest or jail time</strong> for an unpaid
                  debt. Civil debt is not a crime in the United States — you
                  cannot be jailed for failing to pay a credit card, medical,
                  or personal loan bill.
                </li>
                <li>
                  <strong>Misrepresent the amount you owe</strong>, falsely
                  claim to be an attorney or a government agency, or claim
                  you&rsquo;ll be sued when they have no actual intention (or
                  legal ability) to do so.
                </li>
                <li>
                  <strong>Threaten to garnish wages or seize property</strong>{" "}
                  without a court judgment already in hand. Garnishment
                  requires winning a lawsuit first — it isn&rsquo;t something
                  a collector can simply decide to do.
                </li>
                <li>
                  <strong>Discuss your debt with third parties</strong> —
                  family, friends, coworkers, or your employer — beyond
                  simply asking for your contact information. Publishing a
                  list of people who allegedly owe debts (a &ldquo;shame
                  list&rdquo;) is explicitly illegal.
                </li>
                <li>
                  <strong>Contact you after you've sent a written cease-communication request</strong>,
                  except to confirm they'll stop or to notify you of a
                  specific action like a lawsuit.
                </li>
                <li>
                  <strong>Add unauthorized fees or interest</strong> not
                  permitted by your original agreement or state law.
                </li>
                <li>
                  <strong>Fail to send required debt validation information</strong>{" "}
                  within 5 days of first contacting you, or continue
                  collection efforts after you've disputed the debt in
                  writing without first providing verification.
                </li>
              </ol>

              <AdUnit position="mid-2" />

              <h2 id="seven-in-seven">The 7-in-7 Calling Rule</h2>
              <p>
                Regulation F introduced a specific, numeric call-frequency
                limit that took effect in November 2021 — often called the
                &ldquo;7-in-7&rdquo; rule:
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Rule</th>
                      <th>What It Means</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>7 calls per week, per debt</td>
                      <td>
                        A collector can call you about a specific debt no
                        more than 7 times within any rolling 7-day period.
                      </td>
                    </tr>
                    <tr>
                      <td>7-day quiet period after a conversation</td>
                      <td>
                        Once you've actually spoken with a collector about a
                        debt by phone, they must wait 7 days before calling
                        about that same debt again.
                      </td>
                    </tr>
                    <tr>
                      <td>Per-debt, not per-collector</td>
                      <td>
                        These limits reset per individual debt — someone
                        collecting on two separate accounts you owe can
                        technically call up to 7 times per week on{" "}
                        <em>each</em> one.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Voicemails, texts, and emails aren&rsquo;t automatically
                counted the same way calls are, but Regulation F still bans
                using any of them in a way that&rsquo;s harassing — the
                numeric caps just give phone calls a bright, easy-to-track
                line.
              </p>

              <h2 id="validation-notice">Your Right to Debt Validation</h2>
              <p>
                Within 5 days of first contacting you about a debt, a
                collector must send a written notice (a &ldquo;validation
                notice&rdquo;) stating the amount owed, the name of the
                original creditor, and your right to dispute the debt. If
                you send a written dispute within 30 days of receiving that
                notice, the collector must{" "}
                <strong>stop collection activity</strong> until it provides
                verification of the debt — proof it&rsquo;s real, accurate,
                and that you're the one who owes it.
              </p>
              <p>
                This is one of the most underused protections in the law.
                Sending a simple written validation request often stops
                collection calls immediately, especially against debt
                buyers who purchased old, poorly-documented accounts and
                sometimes can&rsquo;t produce adequate verification at all.
              </p>

              <h2 id="what-to-do">What to Do If You&rsquo;ve Been Violated</h2>
              <ol>
                <li>
                  <strong>Document everything immediately.</strong> Date,
                  time, phone number, what was said (as close to verbatim as
                  you can manage), and any witnesses. If it's a voicemail,
                  save it.
                </li>
                <li>
                  <strong>Send a written cease-communication or validation request</strong>{" "}
                  by certified mail with return receipt, so you have proof
                  it was received.
                </li>
                <li>
                  <strong>File a complaint with the CFPB</strong> at
                  consumerfinance.gov/complaint — it's free, and the
                  collector is required to respond to the agency.
                </li>
                <li>
                  <strong>Consult a consumer-rights attorney</strong> about
                  whether to sue. Many take FDCPA cases without an upfront
                  fee because the statute makes the collector pay your legal
                  costs if you win.
                </li>
              </ol>

              <h2 id="damages">What You Can Recover</h2>
              <p>
                If you sue and win, the FDCPA lets you recover several
                things at once — you don&rsquo;t have to choose only one:
              </p>
              <ul>
                <li>
                  <strong>Actual damages</strong> — real financial harm
                  (lost wages from taking time off to deal with the calls,
                  bank fees, etc.) plus documented emotional distress.
                </li>
                <li>
                  <strong>Statutory damages up to $1,000</strong> — awarded
                  at the court&rsquo;s discretion even if you can&rsquo;t
                  prove a specific dollar loss.
                </li>
                <li>
                  <strong>Attorney&rsquo;s fees and court costs</strong> —
                  the FDCPA is a &ldquo;fee-shifting&rdquo; statute, meaning
                  a losing collector pays your reasonable legal fees, not
                  just any damages awarded.
                </li>
              </ul>
              <p>
                You have <strong>one year from the date of the violation</strong>{" "}
                to file suit, under 15 U.S.C. § 1692k(d). This deadline has
                been enforced strictly, so don&rsquo;t wait if you're
                seriously considering it.
              </p>

              <h2 id="reporting">Where to Report a Violation</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Where</th>
                      <th>Best For</th>
                      <th>Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>CFPB (consumerfinance.gov/complaint)</td>
                      <td>Getting the collector to formally respond; building a paper trail</td>
                      <td>Free</td>
                    </tr>
                    <tr>
                      <td>FTC (reportfraud.ftc.gov)</td>
                      <td>Flagging a pattern for federal enforcement action</td>
                      <td>Free</td>
                    </tr>
                    <tr>
                      <td>State Attorney General</td>
                      <td>State-specific consumer protection laws that go beyond the FDCPA</td>
                      <td>Free</td>
                    </tr>
                    <tr>
                      <td>Private lawsuit (small claims or with an attorney)</td>
                      <td>Actually recovering statutory damages and stopping the behavior</td>
                      <td>Often free with a contingency attorney</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Filing with the CFPB or FTC doesn&rsquo;t put money in your
                pocket by itself — it&rsquo;s a regulatory complaint, not a
                lawsuit. If you want damages, a private suit (or a demand
                letter as a first step — see our{" "}
                <Link href="/legal-templates/demand-letter-template/">
                  free demand letter template
                </Link>
                ) is the path that actually compensates you.
              </p>

              <h2 id="faq">Frequently Asked Questions</h2>
            </div>

            <FAQAccordion items={faqs} />

            <div className="mt-10">
              <VerdictBox id="bottom-line">
                <p>
                  Owing a debt doesn&rsquo;t forfeit your right to be
                  treated legally during collection. If a collector has
                  called outside legal hours, threatened you, lied about
                  what they can do, or ignored a written dispute, that's a
                  federal violation regardless of whether the underlying
                  debt is real. Document it, send a written request by
                  certified mail, and file a CFPB complaint — the
                  fee-shifting structure of the FDCPA means pursuing it
                  seriously rarely costs you anything out of pocket.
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
