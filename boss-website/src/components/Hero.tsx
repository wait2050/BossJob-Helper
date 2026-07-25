import { motion } from "framer-motion";
import { Download, ShoppingBag, ArrowDown, Sparkles } from "lucide-react";
import { SITE } from "@/lib/site";

const MARQUEE = [
  "批量自动投递",
  "AI 简历匹配",
  "10 元 / 100 岗位",
  "邀请得额度",
  "一键海投",
  "提升回复率",
  "BOSS 直聘专用",
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-cream pt-28 pb-16 md:pt-36 md:pb-24">
      {/* 几何装饰 blob */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-80 w-80 animate-blob bg-pink/30 blur-2xl" />
        <div className="absolute -right-20 top-10 h-72 w-72 animate-blob bg-blue/25 blur-2xl [animation-delay:1.5s]" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 animate-blob bg-sun/40 blur-2xl [animation-delay:3s]" />
        <div className="absolute inset-0 bg-dots opacity-40" />
      </div>

      {/* 漂浮几何块 */}
      <div className="pointer-events-none absolute left-[6%] top-[42%] hidden h-16 w-16 rotate-12 animate-float rounded-2xl border-[3px] border-ink bg-pink lg:block" />
      <div className="pointer-events-none absolute right-[8%] top-[28%] hidden h-12 w-12 -rotate-12 animate-float rounded-full border-[3px] border-ink bg-blue [animation-delay:2s] lg:block" />
      <div className="pointer-events-none absolute right-[14%] bottom-[14%] hidden h-10 w-10 rotate-45 animate-float border-[3px] border-ink bg-sun [animation-delay:4s] lg:block" />

      <div className="container relative">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2.5} />
              AI 驱动的求职效率工具
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display mt-6 text-hero font-extrabold text-ink"
          >
            一键<span className="text-pink">海投</span>
            <br />
            让 AI 帮你<span className="relative inline-block">
              <span className="relative z-10 text-blue">高效求职</span>
              <span className="absolute -bottom-1 left-0 z-0 h-4 w-full -rotate-1 bg-sun" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="font-body mx-auto mt-6 max-w-2xl text-lg text-ink/70 md:text-xl"
          >
            Boss海投助手是专为 BOSS 直聘打造的 Chrome 插件，自动批量投递 + AI 简历匹配，
            把一天的海投压缩到几分钟。<span className="font-bold text-ink">10 元搞定 100 个岗位。</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href={SITE.LANZO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pink w-full sm:w-auto"
            >
              <Download className="h-5 w-5" strokeWidth={2.5} />
              免费下载插件
            </a>
            <a
              href={SITE.BUY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-blue w-full sm:w-auto"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={2.5} />
              购买投递额度
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="font-body mt-4 text-sm text-ink/50"
          >
            邀请好友，双方各得 10 次免费额度 · 无需注册即可下载
          </motion.p>
        </div>

        {/* 滚动指示 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <a href="#pain" className="flex flex-col items-center gap-1.5 text-ink/40 hover:text-pink">
            <span className="font-body text-xs font-semibold uppercase tracking-widest">向下滚动</span>
            <ArrowDown className="h-5 w-5 animate-bounce" strokeWidth={2.5} />
          </a>
        </motion.div>
      </div>

      {/* 跑马灯 */}
      <div className="relative mt-16 border-y-[3px] border-ink bg-ink py-3">
        <div className="flex w-max animate-marquee gap-8">
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i} className="font-display flex items-center gap-8 text-lg font-bold text-cream">
              {t}
              <span className="text-pink">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
