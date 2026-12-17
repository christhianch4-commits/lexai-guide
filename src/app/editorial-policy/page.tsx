import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Who Writes Our Guides & How | LexAI Guide" },
  description:
    "LexAI Guide's guides are written by the LexAI Guide Editorial Team. Here's who we are, where our figures come from, how we update them, and what this site is not.",
  alternates: { canonical: "/editorial-policy/" },
};

export default function Page() {
  return (
    <div className="container-page py-14 md:py-20">
      <div className="article-prose max-w-2xl">
        <p className="text-caption-mono text-ink-soft">
          Last updated: December 17, 2026
        </p>
        <h1 className="text-display-h1 mb-6 text-ink">
          Who Writes Our Guides, and How
        </h1>

        <p>
          Legal content is high-stakes: get a deadline wrong and someone
          misses their window to file. This page explains who writes LexAI
          Guide, where the numbers come from, and how we keep them current,
          so you can decide how much to rely on what you read here.
        </p>

        <h2>Who Writes the Guides</h2>
        <p>
          Every guide on this site is written and maintained by the{" "}
          <strong>LexAI Guide Editorial Team</strong>, a small independent
          team of writers. We are not lawyers, and our guides are not
          reviewed by an attorney before publication. We write from
          published law and from the practical experience of dealing with
          everyday problems like deposits, small claims, and contracts, and
          we say plainly when a situation needs a licensed attorney.
        </p>

        <h2>Where Our Information Comes From</h2>
        <p>
          State-specific figures — small claims limits, security deposit
          deadlines, statutes of limitations, notice periods — are compiled
          from official sources: the published statutes of each state and
          the self-help pages of state court systems. Secondary summaries
          are a starting point to check, never a source to copy.
        </p>
        <p>
          Before you act on a figure, check it against the official source
          for your state:
        </p>
        <ul>
          <li>
            <strong>Your state legislature&rsquo;s website</strong> for the
            current text of the statute.
          </li>
          <li>
            <strong>Your state court&rsquo;s self-help center</strong> for
            small claims limits, filing fees, and forms.
          </li>
          <li>
            <strong>Your local court clerk</strong> for anything that
            depends on your county.
          </li>
        </ul>

        <h2>How We Write and Check a Guide</h2>
        <ul>
          <li>
            <strong>Drafting.</strong> Each guide explains the underlying
            law in plain English instead of reproducing statute language.
          </li>
          <li>
            <strong>Checking figures.</strong> Each state-specific figure is
            compared against the statute or court page it comes from before
            the guide is published or updated.
          </li>
          <li>
            <strong>Plain-language check.</strong> If a paragraph needs a
            law degree to parse, it gets rewritten.
          </li>
        </ul>

        <h2>How We Review AI Tools</h2>
        <p>
          Our AI tool reviews compare each platform&rsquo;s published
          features, pricing, and terms. When we have used a tool ourselves,
          the review says so. Ratings are not for sale — see our{" "}
          <a href="/affiliate-disclosure/">Affiliate Disclosure</a> for how
          the site is funded.
        </p>

        <h2>Dates and Updates</h2>
        <p>
          Laws change every legislative session. Every guide shows the date
          it was last updated at the top of the page. We recheck
          state-specific figures at least once a year, and sooner when we
          learn of a change.
        </p>

        <h2>Corrections</h2>
        <p>
          If you spot something wrong or outdated,{" "}
          <a href="/contact/">tell us</a>. Corrections take priority over new
          content, and the guide&rsquo;s update date changes when we fix it.
        </p>

        <h2>This Is Not Legal Advice</h2>
        <p>
          LexAI Guide is not a law firm, and nothing on this site is legal
          advice or creates an attorney-client relationship. Our guides are
          general information to help you understand a problem and decide
          your next step. For advice about your specific situation, talk to
          a licensed attorney in your state or your local legal aid office.
        </p>
      </div>
    </div>
  );
}
