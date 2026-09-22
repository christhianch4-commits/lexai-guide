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

const article = getArticle("ai-legal-tools", "ai-contract-review-tools")!;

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
  { id: "what-they-catch", text: "What AI Contract Review Actually Catches" },
  { id: "the-hallucination-problem", text: "The Hallucination Problem, By the Numbers" },
  { id: "general-vs-specialized", text: "General Chatbots vs. Purpose-Built Tools" },
  { id: "what-they-miss", text: "What No AI Tool Can Tell You" },
  { id: "when-to-use", text: "When an AI Tool Is Genuinely Enough" },
  { id: "when-to-call-lawyer", text: "When to Still Call a Lawyer" },
  { id: "faq", text: "Frequently Asked Questions" },
  { id: "bottom-line", text: "The Bottom Line" },
];

const faqs = [
  {
    question: "Can I just paste a contract into ChatGPT and trust the answer?",
    answer:
      "Not without independently verifying anything important. Stanford's RegLab found general-purpose models like ChatGPT hallucinate on specific, verifiable legal questions a majority of the time when tested against real case facts. It's a reasonable starting point for spotting obviously unusual language, but not a substitute for verification on anything that actually matters to you.",
  },
  {
    question: "Are paid, specialized legal AI tools actually more reliable?",
    answer:
      "Meaningfully more reliable than general chatbots, but still not error-free. A 2025 Stanford study of purpose-built legal research tools found hallucination rates around 17% for one leading platform and over 40% for a general model used in the same test — better, but still high enough that professional users are expected to verify every citation and proposition rather than trust the output outright.",
  },
  {
    question: "What's the single biggest risk of relying on AI for contract review?",
    answer:
      "Missing what a clause means for your specific deal, not just whether the clause exists. AI tools are genuinely good at flagging \"this contract has an indemnification clause\" — they're much weaker at telling you whether that specific indemnification language is a bad deal for your specific situation, which requires judgment about your risk tolerance and leverage, not just clause detection.",
  },
  {
    question: "Is a $300 lawyer review actually worth it for a small contract?",
    answer:
      "For anything with real financial exposure, ongoing obligations, or terms you don't fully understand, usually yes — a one-time flat fee for a focused review is often cheap insurance relative to the downside of a bad clause you didn't catch. For a low-stakes, templated agreement (a simple freelance NDA, for instance), an AI pass plus your own careful read is often proportionate to the risk.",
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
                "AI contract review tools are genuinely good at fast clause detection and extraction — purpose-built tools hit roughly 90%+ accuracy identifying standard clauses, comparable to or better than a first-pass human review.",
                "General-purpose chatbots like ChatGPT hallucinate on specific legal questions a majority of the time in controlled testing (Stanford RegLab). Purpose-built legal tools do meaningfully better but still aren't error-free.",
                "No AI tool can tell you whether a deal is a good idea for your specific situation — that requires judgment about your leverage and risk tolerance, which is exactly what a human lawyer still adds.",
              ]}
            />

            <AdUnit position="hero" />

            <div className="article-prose">
              <p>
                AI contract review promises the speed of a search function
                with the judgment of a lawyer. It genuinely delivers on the
                first half. The second half is where the real, measurable
                gap still sits — and the research on exactly how big that
                gap is has gotten a lot more specific recently.
              </p>

              <h2 id="what-they-catch">What AI Contract Review Actually Catches</h2>
              <p>
                Modern AI contract tools are built to scan a document
                against a library of known clause types and flag what's
                present, missing, or unusual. Independent testing puts
                purpose-built tools at roughly{" "}
                <strong>90&ndash;96% accuracy</strong> on tasks like clause
                identification, party and date extraction, and flagging
                deviations from a standard playbook — genuinely comparable
                to, or in some narrow tasks better than, a first-pass human
                review for speed and consistency.
              </p>

              <h2 id="the-hallucination-problem">The Hallucination Problem, By the Numbers</h2>
              <p>
                Here's the part that gets glossed over in most marketing:
                accuracy on <em>clause detection</em> is a different
                question from accuracy on <em>legal reasoning and advice</em>,
                and the numbers on the second question are much less
                comfortable.
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Tool Type</th>
                      <th>Hallucination Rate on Legal Questions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>General chatbot (ChatGPT-3.5)</td>
                      <td>~69%, per Stanford RegLab testing against real federal case facts</td>
                    </tr>
                    <tr>
                      <td>General chatbot (GPT-4, in a 2025 legal-tool study)</td>
                      <td>~43%</td>
                    </tr>
                    <tr>
                      <td>Specialized legal research tool (Westlaw AI-Assisted Research)</td>
                      <td>~33%</td>
                    </tr>
                    <tr>
                      <td>Specialized legal research tool (Lexis+ AI)</td>
                      <td>~17%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                These figures come from two separate Stanford studies
                testing models and tools against specific, verifiable legal
                questions and case citations — not general conversation.
                The pattern is consistent across both: purpose-built legal
                tools meaningfully outperform general chatbots, but even
                the best-performing specialized tool still produced an
                incorrect or fabricated answer on a real, checkable
                question roughly one time in six.
              </p>

              <AdUnit position="mid-1" />

              <h2 id="general-vs-specialized">General Chatbots vs. Purpose-Built Tools</h2>
              <p>
                If you're going to use AI at all for contract review, this
                distinction matters more than which specific brand you
                pick:
              </p>
              <ul>
                <li>
                  <strong>General-purpose chatbots</strong> (ChatGPT,
                  Claude, Gemini used generically) have no consistency
                  guarantee — the same clause pasted twice can get two
                  different interpretations, and they don't reliably push
                  back on an incorrect legal assumption baked into your
                  question.
                </li>
                <li>
                  <strong>Purpose-built contract review tools</strong>{" "}
                  (built specifically for clause libraries and playbook
                  comparison) trade some flexibility for consistency and
                  meaningfully lower error rates, at the cost of usually
                  requiring upfront configuration and, for the
                  enterprise-grade tools, real budget.
                </li>
              </ul>

              <h2 id="what-they-miss">What No AI Tool Can Tell You</h2>
              <p>
                Even the most accurate tool answers &ldquo;what does this
                clause say&rdquo; and &ldquo;is this clause unusual&rdquo;
                — not &ldquo;is this a good deal for <em>you</em>,
                specifically, right now.&rdquo; That second question
                depends on your leverage in the negotiation, how badly you
                need the deal to close, what you'd realistically do if it
                fell through, and risk tolerances no AI model has access
                to. This is the gap the article's own framing points at: AI
                catches missing clauses in seconds, but it can't tell you
                whether the deal itself is wise.
              </p>

              <AdUnit position="mid-2" />

              <h2 id="when-to-use">When an AI Tool Is Genuinely Enough</h2>
              <ul>
                <li>Low-stakes, templated agreements with limited financial exposure.</li>
                <li>A first-pass scan before your own careful read, to flag anything obviously missing.</li>
                <li>Comparing a contract against a standard template you already trust.</li>
              </ul>

              <h2 id="when-to-call-lawyer">When to Still Call a Lawyer</h2>
              <ul>
                <li>Meaningful financial exposure or a long-term obligation.</li>
                <li>Heavily negotiated, non-standard, or unusually structured terms.</li>
                <li>Anything involving liability, indemnification, or IP ownership you don't fully understand.</li>
                <li>A one-time flat-fee review — often a few hundred dollars — is frequently cheap insurance relative to the downside of missing something that matters.</li>
              </ul>

              <h2 id="faq">Frequently Asked Questions</h2>
            </div>

            <FAQAccordion items={faqs} />

            <div className="mt-10">
              <VerdictBox id="bottom-line">
                <p>
                  AI contract review tools are a real productivity gain for
                  clause detection and a fast first pass — the accuracy
                  numbers on that specific task back it up. They are not,
                  by the same research, a reliable substitute for legal
                  judgment on anything with real stakes, and general
                  chatbots specifically should be treated as a starting
                  point to verify, not an answer to trust. Use them to move
                  faster; use a lawyer to decide if the deal is actually
                  good.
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
