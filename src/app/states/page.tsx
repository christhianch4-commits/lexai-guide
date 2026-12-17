import type { Metadata } from "next";
import Link from "next/link";
import PillarHero from "@/components/pillar/PillarHero";
import SectionHeading from "@/components/ui/SectionHeading";
import USStateMap from "@/components/map/USStateMap";
import AdUnit from "@/components/ui/AdUnit";
import { STATES, NATIONAL_MEDIANS, formatUsd } from "@/lib/states";

export const metadata: Metadata = {
  title: { absolute: "Legal Limits and Deadlines by State: All 50 States | LexAI Guide" },
  description:
    "Compare small claims limits, security deposit return deadlines, contract statutes of limitations, and notice-to-quit periods across all 50 states in one table.",
  alternates: { canonical: "/states/" },
};

const RELATED = [
  { label: "Small Claims Limit Calculator", href: "/calculators/small-claims-limit/" },
  { label: "Tenant Rights by State", href: "/know-your-rights/tenant-rights-by-state/" },
  { label: "Security Deposit Deduction Checker", href: "/calculators/security-deposit-checker/" },
  { label: "Landlord Keeping Your Deposit?", href: "/self-help-guides/landlord-keeping-security-deposit/" },
];

export default function Page() {
  const states = [...STATES].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <PillarHero
        icon="🗺️"
        eyebrow="By State"
        title="Legal Limits and Deadlines in All 50 States"
        description="Small claims limits, security deposit deadlines, and filing windows change at every state line. Every state is in one table below, so you can see yours and how it compares."
      />

      <section className="container-page py-14 md:py-20">
        <USStateMap />
      </section>

      <div className="container-page">
        <AdUnit position="hero" />
      </div>

      <section className="container-page py-14 md:py-20">
        <SectionHeading
          eyebrow="50-state comparison"
          title="Every state, side by side"
          description={`For reference, the 50-state medians are a ${formatUsd(
            NATIONAL_MEDIANS.smallClaimsLimit
          )} small claims limit, a ${NATIONAL_MEDIANS.securityDepositDeadlineDays}-day deposit return deadline, a ${NATIONAL_MEDIANS.statuteOfLimitationsContractYears}-year window for written contract claims, and a ${NATIONAL_MEDIANS.tenantNoticeToQuitDays}-day notice to quit.`}
        />

        <div className="mt-8 overflow-x-auto rounded-md border border-mist">
          <table className="w-full min-w-[860px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Small claims limits, deposit deadlines, statutes of limitations and notice periods for all 50 states
            </caption>
            <thead>
              <tr className="border-b border-mist bg-mist/50 align-bottom">
                <th scope="col" className="px-4 py-3 font-semibold text-ink">State</th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">Small claims limit</th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">Deposit return deadline</th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">Contract claims window</th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">Notice to quit</th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">At-will employment</th>
              </tr>
            </thead>
            <tbody>
              {states.map((state, i) => (
                <tr
                  key={state.slug}
                  id={state.slug}
                  className={`scroll-mt-24 border-b border-mist/70 align-top last:border-b-0 target:bg-signal/10 ${
                    i % 2 === 1 ? "bg-paper" : "bg-paper-raised"
                  }`}
                >
                  <th scope="row" className="max-w-[300px] px-4 py-4 font-normal">
                    <span className="flex items-center gap-2">
                      <span className="font-mono text-xs text-ink-soft/70">{state.abbr}</span>
                      <span className="font-semibold text-ink">{state.name}</span>
                    </span>
                    <span className="mt-1.5 block text-[13px] leading-snug text-ink-soft">
                      {state.summary}
                    </span>
                  </th>
                  <td className="px-4 py-4 text-ink">
                    <span className="font-medium">{formatUsd(state.smallClaimsLimit)}</span>
                    <span className="mt-1 block text-[13px] leading-snug text-ink-soft">
                      {state.smallClaimsCourtName}
                    </span>
                  </td>
                  <td className="px-4 py-4 font-medium text-ink">
                    {state.securityDepositDeadlineDays} days
                  </td>
                  <td className="px-4 py-4 font-medium text-ink">
                    {state.statuteOfLimitationsContractYears} years
                  </td>
                  <td className="px-4 py-4 font-medium text-ink">
                    {state.tenantNoticeToQuitDays} days
                  </td>
                  <td className="px-4 py-4 text-ink-soft">
                    {state.atWillException ? "Yes, with exceptions" : "Yes"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 max-w-3xl text-sm text-ink-soft">
          These figures are general information, not legal advice. Limits and
          deadlines change, and some depend on your lease, county, or the type
          of claim, so confirm the current rule with your state court or a
          local attorney before you file or send notice.
        </p>
      </section>

      <section className="bg-mist/40 py-14 md:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Put the numbers to work" title="Related tools and guides" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RELATED.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="card-hover rounded-[var(--radius-card)] border border-mist bg-paper-raised p-4 text-sm font-medium text-ink"
              >
                {item.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="container-page flex justify-center py-4">
        <AdUnit position="above-footer" />
      </div>
    </>
  );
}
