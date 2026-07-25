import Reveal from "./Reveal";
import { Download, ShoppingBag } from "lucide-react";
import { SITE } from "@/lib/site";

export default function FinalCTA() {
  return (
    <section className="relative bg-cream py-20 md:py-28">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] border-[3px] border-ink bg-pink shadow-hard">
            {/* 撞色装饰块 */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-sun/40 blur-2xl" />
              <div className="absolute -right-10 -bottom-20 h-72 w-72 rounded-full bg-blue/40 blur-2xl" />
              <div className="absolute right-[10%] top-[15%] h-12 w-12 rotate-12 rounded-xl border-[3px] border-ink bg-sun" />
              <div className="absolute left-[12%] bottom-[18%] h-8 w-8 -rotate-12 rounded-full border-[3px] border-ink bg-blue" />
              <div className="absolute inset-0 bg-grid opacity-10" />
            </div>

            <div className="relative px-6 py-16 text-center md:px-12 md:py-20">
              <h2 className="font-display mx-auto max-w-3xl text-4xl font-extrabold text-cream md:text-6xl">
                别再等了，
                <span className="relative inline-block">
                  <span className="relative z-10">现在就开投</span>
                  <span className="absolute -bottom-1 left-0 z-0 h-4 w-full -rotate-1 bg-blue" />
                </span>
              </h2>
              <p className="font-body mx-auto mt-5 max-w-xl text-lg text-cream/80">
                下载插件，几分钟内开始你的高效求职。免费体验，满意再付费。
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={SITE.LANZO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sun w-full sm:w-auto"
                >
                  <Download className="h-5 w-5" strokeWidth={2.5} />
                  免费下载插件
                </a>
                <a
                  href={SITE.BUY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost w-full sm:w-auto"
                >
                  <ShoppingBag className="h-5 w-5" strokeWidth={2.5} />
                  购买投递额度
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
