"use client";

import { useState } from "react";
import Link from "next/link";
import { STATES, NATIONAL_MEDIANS, stateHref } from "@/lib/states";

export default function StatuteOfLimitationsCalculator() {
  const [stateSlug, setStateSlug] = useState("");
  const state = STATES.find((s) => s.slug === stateSlug);

  const comparedToMedian = state
    ? state.statuteOfLimitationsContractYears - NATIONAL_MEDIANS.statuteOfLimitationsContractYears
    : 0;

  return (
    <div className="rounded-lg border border-mist bg-paper-raised p-6 md:p-8">
      <label htmlFor="sol-state" className="text-sm font-medium text-ink">
        Select your state
      </label>
      <select
        id="sol-state"
        value={stateSlug}
        onChange={(e) => setStateSlug(e.target.value)}
        className="mt-2 w-full rounded-md border border-mist bg-paper px-4 py-3.5 text-base text-ink focus-visible:outline-authority"
      >
        <option value="">Choose a state…</option>
        {STATES.map((s) => (
          <option key={s.slug} value={s.slug}>
            {s.name}
          </option>
        ))}
      </select>

      <div className="mt-6" aria-live="polite">
        {state ? (
          <div className="rounded-md border-l-4 border-authority bg-authority-soft p-5">
            <p className="text-caption-mono uppercase tracking-wider text-authority-dark">
              {state.name}: Written Contracts
            </p>
            <p className="mt-1 font-display text-4xl font-bold text-ink">
              {state.statuteOfLimitationsContractYears}{" "}
              {state.statuteOfLimitationsContractYears === 1 ? "year" : "years"}
            </p>
            <p className="mt-2 text-sm text-ink-soft">
              {comparedToMedian === 0
                ? `Right at the 50-state median of ${NATIONAL_MEDIANS.statuteOfLimitationsContractYears} years.`
                : comparedToMedian > 0
                  ? `That's ${comparedToMedian} year${comparedToMedian === 1 ? "" : "s"} longer than the 50-state median of ${NATIONAL_MEDIANS.statuteOfLimitationsContractYears} years.`
                  : `That's ${Math.abs(comparedToMedian)} year${Math.abs(comparedToMedian) === 1 ? "" : "s"} shorter than the 50-state median of ${NATIONAL_MEDIANS.statuteOfLimitationsContractYears} years.`}
            </p>
            <p className="mt-4 text-[13px] leading-relaxed text-ink-soft">
              This is the deadline to file a lawsuit for breach of a{" "}
              <strong>written</strong> contract, counted from the date of
              breach (not the date the contract was signed). Oral
              contracts, personal injury, and property damage claims each
              have their own, often shorter, deadlines under the same
              state's law — this tool covers written contracts
              specifically.
            </p>
            <Link
              href={stateHref(state.slug)}
              className="link-underline mt-4 inline-flex items-center gap-1 text-sm font-medium text-authority"
            >
              View full {state.name} guide →
            </Link>
          </div>
        ) : (
          <div className="rounded-md border border-dashed border-mist p-8 text-center text-sm text-ink-soft">
            Select a state above to see its statute of limitations for
            written contracts.
          </div>
        )}
      </div>
    </div>
  );
}
