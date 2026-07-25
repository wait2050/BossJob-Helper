import Reveal from "./Reveal";
import Icon from "./Icon";
import { PAINS } from "@/lib/site";

const COLOR_MAP: Record<string, { bg: string; icon: string }> = {
  pink: { bg: "bg-pink", icon: "text-cream" },
  blue: { bg: "bg-blue", icon: "text-cream" },
  sun: { bg: "bg-sun", icon: "text-ink" },
};

export default function PainPoints() {
  return (
    <section id="pain" className="relative bg-cream py-20 md:py-28">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">求职痛点</span>
          <h2 className="font-display mt-5 text-4xl font-extrabold text-ink md:text-5xl">
            还在<span className="text-pink">手动死磕</span>投递？
          </h2>
          <p className="font-body mt-4 text-lg text-ink/60">
            求职路上这三个坑，几乎每个人都踩过。是时候换个方式了。
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PAINS.map((p, i) => {
            const c = COLOR_MAP[p.color];
            return (
              <Reveal key={p.title} delay={i * 0.1}>
                <div className="card-hard group h-full p-7 transition-transform duration-300 hover:-translate-y-1.5">
                  <div
                    className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border-[3px] border-ink ${c.bg} ${c.icon} transition-transform duration-300 group-hover:rotate-6`}
                  >
                    <Icon name={p.icon} className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-ink">{p.title}</h3>
                  <p className="font-body mt-3 text-base leading-relaxed text-ink/65">{p.desc}</p>
                  <div className="mt-6 font-display text-5xl font-extrabold text-ink/10">
                    0{i + 1}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
