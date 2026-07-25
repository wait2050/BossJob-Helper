import { useEffect, useState } from "react";
import { Menu, X, Rocket, Download } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="container">
        <nav
          className={`flex items-center justify-between rounded-2xl border-[3px] border-ink px-4 py-2.5 transition-all duration-300 ${
            scrolled ? "bg-cream shadow-hard-sm" : "bg-cream/80 backdrop-blur"
          }`}
        >
          {/* Logo */}
          <a href="#top" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border-[3px] border-ink bg-pink text-cream">
              <Rocket className="h-5 w-5" strokeWidth={2.5} />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight">
              Boss<span className="text-pink">海投</span>助手
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-lg px-3 py-2 font-body text-sm font-semibold text-ink/80 transition-colors hover:bg-sun hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden items-center gap-2 md:flex">
            <a
              href={SITE.LANZO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pink !px-5 !py-2 !text-sm"
            >
              <Download className="h-4 w-4" strokeWidth={2.5} />
              下载插件
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border-[3px] border-ink bg-sun md:hidden"
            aria-label="菜单"
          >
            {open ? <X className="h-5 w-5" strokeWidth={2.5} /> : <Menu className="h-5 w-5" strokeWidth={2.5} />}
          </button>
        </nav>

        {/* Mobile menu */}
        {open && (
          <div className="mt-2 rounded-2xl border-[3px] border-ink bg-cream p-3 shadow-hard-sm md:hidden">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-4 py-3 font-body font-semibold hover:bg-sun"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={SITE.LANZO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pink mt-2 w-full"
            >
              <Download className="h-4 w-4" strokeWidth={2.5} />
              下载插件
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
