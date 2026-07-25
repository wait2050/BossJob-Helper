import Reveal from "./Reveal";
import Icon from "./Icon";
import { STEPS } from "@/lib/site";

const COLORS = ["bg-pink text-cream", "bg-blue text-cream", "bg-sun text-ink", "bg-cream text-ink"];

export default function Process() {
  return (
    <section id="process" className="relative bg-cream py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-30" />
      <div className="container relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">使用流程</span>
          <h2 className="font-display mt-5 text-4xl font-extrabold text-ink md:text-5xl">
            四步上手，<span className="text-blue">分钟级开投</span>
          </h2>
          <p className="font-body mt-4 text-lg text-ink/60">
            无需复杂配置，下载即用，第一次也能轻松搞定。
          </p>
        </Reveal>

        <div className="relative mt-16">
          {/* 连接线（桌面） */}
          <div className="absolute left-0 right-0 top-10 hidden border-t-4 border-dashed border-ink/30 md:block" />

          <div className="grid gap-8 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.no} delay={i * 0.1} className="relative">
                <div className="flex flex-col items-center text-center">
                  {/* 圆形序号徽章 */}
                  <div
                    className={`relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-[3px] border-ink ${COLORS[i]} shadow-hard-sm transition-transform duration-300 hover:-translate-y-1`}
                  >
                    <Icon name={s.icon} className="h-9 w-9" />
                    <span className="font-display absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-[3px] border-ink bg-cream text-xs font-extrabold text-ink">
                      {s.no}
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-xl font-bold text-ink">{s.title}</h3>
                  <p className="font-body mt-2 text-sm leading-relaxed text-ink/65">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
