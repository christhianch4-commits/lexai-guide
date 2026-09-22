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

const article = getArticle("know-your-rights", "how-to-remove-personal-info-internet")!;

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
  { id: "why-there", text: "Why Your Info Is Public in the First Place" },
  { id: "california-drop", text: "California Residents: The DROP Tool" },
  { id: "everyone-else", text: "Everyone Else: The Manual Opt-Out Process" },
  { id: "google-results", text: "Removing Yourself from Google Search" },
  { id: "legal-backing", text: "The Law Behind Your Opt-Out Right" },
  { id: "keeping-it-off", text: "Keeping Your Info from Coming Back" },
  { id: "faq", text: "Frequently Asked Questions" },
  { id: "bottom-line", text: "The Bottom Line" },
];

const faqs = [
  {
    question: "Will opting out of data broker sites remove my info forever?",
    answer:
      "No — most brokers re-acquire and re-publish data periodically from public records and other sources, so opt-outs typically need to be repeated every few months to a year. This is exactly the ongoing-maintenance problem California's DROP tool addresses for its residents by requiring brokers to check the opt-out list at least every 45 days rather than making you resubmit manually.",
  },
  {
    question: "Do I have to pay a service like DeleteMe to do this?",
    answer:
      "No — every opt-out described here is free to do yourself. Paid removal services exist because doing this manually across 100+ sites, and repeating it periodically, is tedious. They're a legitimate time-saver, not something required to exercise your rights, and California residents now have a free, official equivalent in the DROP tool.",
  },
  {
    question: "Can I sue a data broker for publishing my information?",
    answer:
      "Generally not just for publishing publicly-available information like your address — most of this data is legally compiled from public records. Your leverage is the opt-out right itself (and in some states, like California, a right to compel deletion), not a lawsuit over the initial publication. If a site is publishing something false and defamatory, or if a background-check-style site is being used for credit, employment, or housing decisions without your consent, that shifts into Fair Credit Reporting Act territory with real legal remedies.",
  },
  {
    question: "Does removing myself from Google Search remove the actual website?",
    answer:
      "No, and this trips a lot of people up. Google's \"Results about you\" tool only removes a page from Google's search results — the information still exists on the original site, and it's still findable directly or through other search engines. For actual removal, you need to submit an opt-out request to the site itself. Doing both together is the most complete approach.",
  },
  {
    question: "What information can't be removed no matter what?",
    answer:
      "Government records that are legally required to be public — property deeds, court records, marriage/divorce filings, voter registration status in some states — generally can't be opted out of at the source, since they're public by law. What you're really controlling is how easily third-party data-broker sites aggregate and resurface that information for anyone to search, not the underlying public record itself.",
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
                "California residents can now wipe their data from 600+ registered data brokers at once, free, through the state's official DROP tool at privacy.ca.gov/drop.",
                "Everyone else has to opt out site by site — tedious, but free and entirely doable in an afternoon for the handful of sites that actually drive most people-search results.",
                "Opting out isn't permanent: brokers re-acquire data from public records periodically, so plan to repeat the process every 6–12 months.",
              ]}
            />

            <AdUnit position="hero" />

            <div className="article-prose">
              <p>
                Search your own name and it's likely a &ldquo;people
                search&rdquo; site is one of the first results — showing
                your age, address, phone number, relatives, and sometimes
                more, all compiled and sold without you ever agreeing to it.
                This data mostly comes from public records (property
                filings, voter rolls, court records) and commercial sources,
                aggregated by <strong>data brokers</strong> who profit from
                selling access to it. You do have a real right to opt out —
                it's just spread across dozens of individual sites instead
                of one button, with one major exception.
              </p>

              <h2 id="why-there">Why Your Info Is Public in the First Place</h2>
              <p>
                Data brokers don't need your permission to compile publicly
                available information — that's the legal foundation their
                entire business rests on. Property records, court filings,
                marriage licenses, and voter registration are public by law
                in most states. Brokers scrape, purchase, and combine this
                with commercial data (loyalty programs, surveys, app
                permissions you granted somewhere) into a searchable profile,
                then sell access to it — to marketers, background-check
                services, and anyone willing to pay a subscription.
              </p>

              <h2 id="california-drop">California Residents: The DROP Tool</h2>
              <p>
                In 2026, California rolled out the most significant
                consumer tool yet for this problem. The{" "}
                <strong>Delete Request and Opt-out Platform (DROP)</strong>,
                mandated by the state's 2023 Delete Act and run by the
                California Privacy Protection Agency, lets California
                residents submit a single deletion request that reaches{" "}
                <strong>every data broker registered in the state — over
                600 of them — at once</strong>, entirely free, at{" "}
                <strong>privacy.ca.gov/drop</strong>.
              </p>
              <ul>
                <li>
                  You verify your identity through the state's identity
                  system with basic information: name, address, email,
                  phone, and date of birth.
                </li>
                <li>
                  Registered brokers are legally required to check DROP at
                  least every 45 days and process pending deletion requests
                  — you don't need to re-submit manually each time.
                </li>
                <li>
                  It can take up to 90 days for your status to update across
                  all brokers after a request, since each one processes on
                  its own cycle.
                </li>
              </ul>
              <p>
                If you're a California resident, this is unambiguously the
                fastest, highest-leverage first step — do it before
                anything else on this page.
              </p>

              <AdUnit position="mid-1" />

              <h2 id="everyone-else">Everyone Else: The Manual Opt-Out Process</h2>
              <p>
                Outside California, there's no single official tool yet, so
                the process is site by site. The good news: a relatively
                small number of major people-search sites are responsible
                for most of what shows up when someone searches your name,
                so this is realistically a one-afternoon project, not a
                hundred-site slog.
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Site Type</th>
                      <th>What They Show</th>
                      <th>How to Opt Out</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>People-search sites</td>
                      <td>Name, age, address history, phone, relatives</td>
                      <td>Search "[site name] opt out" — nearly all publish a dedicated opt-out page, usually requiring you to find your own listing first</td>
                    </tr>
                    <tr>
                      <td>Background-check aggregators</td>
                      <td>Court records, possible criminal history summaries</td>
                      <td>Same process; if used for employment/credit decisions, FCRA rights may also apply — see below</td>
                    </tr>
                    <tr>
                      <td>Marketing data brokers</td>
                      <td>Purchase history, interests, demographic profiles</td>
                      <td>Many participate in industry opt-out portals covering dozens of members with one submission</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                A practical workflow: search your own full name plus your
                city, note which sites actually surface your real
                information (not everyone with your name — check the
                details match), and work through each site's own opt-out
                page one at a time. Most require an email confirmation;
                keep a simple log of which sites you've completed, since
                you'll want to redo this periodically.
              </p>

              <AdUnit position="mid-2" />

              <h2 id="google-results">Removing Yourself from Google Search</h2>
              <p>
                Separately from the sites themselves, Google offers a{" "}
                <strong>&ldquo;Results about you&rdquo;</strong> tool that
                lets you monitor for your phone number, home address, or
                email appearing in Google Search results and request their
                removal directly from the search results page.
              </p>
              <p>
                The important limitation:{" "}
                <strong>
                  this only removes the page from Google's search results —
                  it does not delete the information from the original
                  website
                </strong>
                . The data broker's page still exists and is still
                reachable directly or via other search engines. For full
                removal, you still need the site's own opt-out process
                above. Doing both together — opting out at the source and
                requesting removal from Google — is the most complete
                approach.
              </p>

              <h2 id="legal-backing">The Law Behind Your Opt-Out Right</h2>
              <p>
                Your ability to opt out rests on a few different legal
                foundations depending on the situation:
              </p>
              <ul>
                <li>
                  <strong>State comprehensive privacy laws</strong> —
                  California (CCPA/CPRA), Colorado, Virginia, Connecticut,
                  and a growing list of other states give residents an
                  explicit right to request deletion of their personal data
                  from covered businesses, including data brokers.
                </li>
                <li>
                  <strong>Fair Credit Reporting Act (FCRA)</strong> — if a
                  site functions as a &ldquo;consumer reporting
                  agency&rdquo; (compiling information used for credit,
                  employment, insurance, or housing decisions), you get
                  FCRA rights: to know what's in your file, dispute
                  inaccuracies, and have errors corrected.
                </li>
                <li>
                  <strong>FTC Act Section 5</strong> — the FTC can act
                  against a data broker whose actual practices contradict
                  its own stated privacy policy or opt-out promises.
                </li>
              </ul>
              <p>
                If you're outside a state with a comprehensive privacy law,
                you're relying primarily on each site's voluntary opt-out
                policy rather than a hard legal entitlement to deletion —
                which is exactly why California's DROP tool, backed by a
                real statutory mandate, is such a meaningful upgrade for
                residents who have it.
              </p>

              <h2 id="keeping-it-off">Keeping Your Info from Coming Back</h2>
              <ol>
                <li>
                  <strong>Set a recurring reminder</strong> — every 6 to 12
                  months — to re-check the major sites, since brokers
                  regularly re-acquire data from public records.
                </li>
                <li>
                  <strong>Limit new public exposure</strong> where you can:
                  use a PO box for anything that becomes a public filing,
                  and review privacy settings on accounts and apps that
                  might resell data.
                </li>
                <li>
                  <strong>Re-enable Google's monitoring</strong> periodically
                  rather than treating it as a one-time setup.
                </li>
              </ol>

              <h2 id="faq">Frequently Asked Questions</h2>
            </div>

            <FAQAccordion items={faqs} />

            <div className="mt-10">
              <VerdictBox id="bottom-line">
                <p>
                  If you're in California, start with the state's free DROP
                  tool — it's a genuine step-change over the old
                  site-by-site grind. Everywhere else, the manual process is
                  tedious but entirely free and doable, and pairing it with
                  Google's removal tool covers the two places most people
                  actually get found: the broker sites themselves, and
                  search results. Just plan to repeat it — this is
                  maintenance, not a one-time fix.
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
