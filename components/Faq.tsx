import { faqLd } from "@/lib/seo";
import { Icon, JsonLd } from "./ui";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-ink/10">
      <JsonLd data={faqLd(items)} />
      {items.map((f, i) => (
        <details key={f.q} className="group border-b border-ink/10 [&_summary::-webkit-details-marker]:hidden" open={i === 0}>
          <summary className="grid cursor-pointer list-none grid-cols-[3rem_1fr_auto] items-center gap-4 py-8 sm:grid-cols-[4.5rem_1fr_auto]">
            <span className="font-mono text-sm text-ink/50">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-[22px] leading-tight tracking-[-0.03em] sm:text-[30px]">{f.q}</span>
            <span className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 transition duration-300 group-open:rotate-45 group-open:bg-ink group-open:text-white">
              <Icon name="plus" className="h-5 w-5" />
            </span>
          </summary>
          <p className="-mt-3 max-w-3xl pb-8 pl-[4rem] text-[17px] leading-relaxed text-muted sm:pl-[5.5rem]">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
