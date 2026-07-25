import Reveal from "./Reveal";
import Icon from "./Icon";
import { Check } from "lucide-react";
import { FEATURES } from "@/lib/site";

const COLOR_MAP: Record<string, { block: string; icon: string; num: string; check: string }> = {
  pink: { block: "bg-pink", icon: "text-cream", num: "text-pink/15", check: "bg-pink text-cream" },
  blue: { block: "bg-blue", icon: "text-cream", num: "text-blue/15", check: "bg-blue text-cream" },
  sun: { block: "bg-sun", icon: "text-ink", num: "text-sun/40", check: "bg-sun text-ink" },
};

export default function Features() {
  return (
    <section id="features" className="relative overflow-hidden bg-ink py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.07]" />
      <div className="container relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow border-ink bg-cream text-ink">核心功能</span>
          <h2 className="font-display mt-5 text-4xl font-extrabold text-cream md:text-5xl">
            三大武器，<span className="text-sun">求职开挂</span>
          </h2>
          <p className="font-body mt-4 text-lg text-cream/60">
            从投递到匹配再到裂变，全链路帮你提升求职效率。
          </p>
        </Reveal>

        <div className="mt-14 space-y-6">
          {FEATURES.map((f, i) => {
            const c = COLOR_MAP[f.color];
            const reversed = i % 2 === 1;
            return (
              <Reveal key={f.no} delay={i * 0.08}>
                <div className="card-hard group grid items-center gap-6 overflow-hidden p-6 md:grid-cols-[auto_1fr_auto] md:p-8">
                  {/* 色块 + 图标 */}
                  <div className="flex items-center gap-5">
                    <div
                      className={`flex h-20 w-20 items-center justify-center rounded-2xl border-[3px] border-ink ${c.block} ${c.icon} transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3`}
                    >
                      <Icon name={f.icon} className="h-10 w-10" />
                    </div>
                    <div className={`font-display text-6xl font-extrabold leading-none md:text-7xl ${c.num}`}>
                      {f.no}
                    </div>
                  </div>

                  {/* 文案 */}
                  <div className={reversed ? "md:order-1" : ""}>
                    <h3 className="font-display text-2xl font-bold text-ink md:text-3xl">{f.title}</h3>
                    <p className="font-body mt-2 text-base leading-relaxed text-ink/65 md:text-lg">
                      {f.desc}
                    </p>
                  </div>

                  {/* 卖点 */}
                  <ul className="flex flex-col gap-2.5 md:min-w-[180px]">
                    {f.points.map((pt) => (
                      <li key={pt} className="font-body flex items-center gap-2.5 text-sm font-semibold text-ink">
                        <span className={`flex h-5 w-5 flex-none items-center justify-center rounded-md border-2 border-ink ${c.check}`}>
                          <Check className="h-3 w-3" strokeWidth={3.5} />
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
