import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { siteContent } from "@/content/site";
import { cn } from "@/lib/utils";

export function NavBar() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);

      const sections = siteContent.nav
        .map((n) => document.getElementById(n.id))
        .filter((el): el is HTMLElement => el !== null);

      for (let i = sections.length - 1; i >= 0; i--) {
        const rect = sections[i].getBoundingClientRect();
        if (rect.top <= 140) {
          setActiveId(sections[i].id);
          break;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-2xl border border-lab-hairline bg-lab-bg/80 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between px-4 sm:px-5">
          {/* Brand with live telemetry pulse */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 font-display text-sm font-semibold tracking-wide text-lab-text transition-colors hover:text-lab-cyan"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lab-cyan opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lab-cyan" />
            </span>
            <span>AJS</span>
            <span className="font-mono text-[11px] font-normal text-lab-muted group-hover:text-lab-cyan/80">
              // LAB
            </span>
          </a>

          {/* Desktop floating pill nav */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden items-center gap-1 rounded-full border border-lab-hairline/80 bg-lab-surface/70 p-1 lg:flex"
          >
            {siteContent.nav.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={cn(
                    "relative rounded-full px-3 py-1.5 font-mono text-[11px] tracking-wider transition-colors",
                    active ? "text-lab-bg" : "text-lab-muted hover:text-lab-text"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-lab-cyan"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span className={active ? "opacity-75" : "text-lab-cyan/70"}>
                      {item.code}
                    </span>
                    <span>{item.label}</span>
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Right telemetry & mobile trigger */}
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border border-lab-hairline bg-lab-surface px-2.5 py-1 font-mono text-[11px] text-lab-cyan sm:inline-block">
              SYS {Math.round(progress)}%
            </span>

            <button
              type="button"
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-lab-hairline bg-lab-surface text-lab-text hover:border-lab-cyan/60 hover:text-lab-cyan lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <nav
            aria-label="Navigasi Mobile"
            className="grid grid-cols-2 gap-1.5 border-t border-lab-hairline p-3 lg:hidden"
          >
            {siteContent.nav.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2 font-mono text-xs transition-colors",
                    active
                      ? "bg-lab-cyan text-lab-bg font-semibold"
                      : "bg-lab-surface/60 text-lab-muted hover:text-lab-text"
                  )}
                >
                  {item.code} · {item.label}
                </a>
              );
            })}
          </nav>
        )}

        {/* Scroll progress hairline */}
        <div aria-hidden="true" className="h-[2px] w-full overflow-hidden rounded-b-2xl bg-lab-hairline/50">
          <div
            className="h-full bg-lab-cyan transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </header>
  );
}
