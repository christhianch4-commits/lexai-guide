export default function VerdictBox({
  id,
  title = "The Bottom Line",
  children,
}: {
  id?: string;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-md border border-mist bg-mist/50 p-6 md:p-8">
      <div className="signature-line">
        {/* scroll-margin-top matches .article-prose h2 so the sticky
            navbar doesn't cover this heading when a TOC link jumps here —
            this box renders outside .article-prose, so that rule doesn't
            reach it on its own. */}
        <h2 id={id} className="font-display text-xl font-semibold text-ink [scroll-margin-top:6rem]">{title}</h2>
      </div>
      <div className="mt-3 text-[15px] leading-relaxed text-ink-soft [&_a]:text-authority [&_a]:underline [&_a]:underline-offset-2 [&_strong]:text-ink [&_strong]:font-semibold">
        {children}
      </div>
    </div>
  );
}
