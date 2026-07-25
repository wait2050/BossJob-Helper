import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import { FAQS } from "@/lib/site";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-cream py-20 md:py-28">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">常见问题</span>
          <h2 className="font-display mt-5 text-4xl font-extrabold text-ink md:text-5xl">
            你想问的，<span className="text-blue">都在这</span>
          </h2>
          <p className="font-body mt-4 text-lg text-ink/60">
            还有疑问？文末联系客服为你解答。
          </p>
        </Reveal>

        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 0.05}>
                <div className="overflow-hidden rounded-2xl border-[3px] border-ink bg-cream shadow-hard-sm">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-lg font-bold text-ink md:text-xl">{item.q}</span>
                    <span
                      className={`flex h-9 w-9 flex-none items-center justify-center rounded-lg border-2 border-ink transition-all duration-300 ${
                        isOpen ? "rotate-45 bg-pink text-cream" : "bg-sun text-ink"
                      }`}
                    >
                      <Plus className="h-5 w-5" strokeWidth={2.5} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="font-body px-6 pb-5 text-base leading-relaxed text-ink/70">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
