import { faqLd } from "@/lib/seo";
import { JsonLd } from "./ui";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-ink/10 rounded-3xl border border-ink/10 bg-white">
      <JsonLd data={faqLd(items)} />
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-5 sm:px-8 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left font-semibold">
            {f.q}
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/15 text-lg transition group-open:rotate-45 group-open:bg-ink group-open:text-white">+</span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink/70">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
