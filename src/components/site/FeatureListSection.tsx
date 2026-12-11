import type { FeatureList } from "@/content/features";
import { Container } from "./blocks";

export function FeatureListSection({ list }: { list: FeatureList }) {
  return (
    <section className="border-t border-slate-200 bg-slate-50 py-16">
      <Container>
        <h2 className="text-[24px] font-semibold text-slate-900 sm:text-[28px]">{list.title}</h2>
        {list.intro && <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-slate-600">{list.intro}</p>}
        <div className="mt-8 space-y-8">
          {list.groups.map((group, gi) => (
            <div key={group.label ?? gi}>
              {group.label && <h3 className="text-[15px] font-semibold uppercase tracking-wide text-slate-500">{group.label}</h3>}
              {list.numbered ? (
                <ol className="mt-3 grid gap-x-8 gap-y-2 text-[15px] text-slate-700 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item, i) => (
                    <li key={item} className="flex gap-3 border-b border-slate-200 py-2">
                      <span className="w-6 shrink-0 text-right tabular-nums text-slate-400">{i + 1}</span>
                      {item}
                    </li>
                  ))}
                </ol>
              ) : (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-[15px] text-slate-700">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
