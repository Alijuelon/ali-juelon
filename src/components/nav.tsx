import { useEffect, useState } from "react";
import { siteContent } from "@/content/site";
import { cn } from "@/lib/utils";

export function NavBar() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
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

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-lab-hairline bg-lab-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#hero"
          className="flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-lab-text hover:text-lab-cyan"
        >
          <span className="h-2 w-2 rounded-full bg-lab-cyan" />
          <span>AJS // LAB</span>
        </a>

        <nav aria-label="Navigasi Utama" className="hidden items-center gap-1 md:flex">
          {siteContent.nav.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  "rounded-md px-2.5 py-1 font-mono text-[11px] tracking-wider transition-colors",
                  active
                    ? "bg-lab-surface text-lab-cyan"
                    : "text-lab-muted hover:text-lab-text"
                )}
              >
                {item.code} — {item.label}
              </a>
            );
          })}
        </nav>

        <span className="font-mono text-[11px] text-lab-muted">
          {Math.round(progress)}%
        </span>
      </div>

      {/* Scroll progress hairline */}
      <div aria-hidden="true" className="h-[2px] w-full bg-lab-hairline">
        <div
          className="h-full bg-lab-cyan transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}
