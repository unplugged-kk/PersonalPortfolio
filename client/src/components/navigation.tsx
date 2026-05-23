import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { themeConfig } from "@/config/themeConfig";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const { navItems, profile } = siteContent;

  useEffect(() => {
    const targets = navItems
      .map((i) => document.querySelector(i.href))
      .filter((el): el is Element => el !== null);
    if (targets.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(`#${visible.target.id}`);
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    targets.forEach((t) => obs.observe(t));
    return () => obs.disconnect();
  }, [navItems]);

  const goTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setIsOpen(false);
  };

  return (
    <nav
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/85 border-b border-border"
      aria-label="Primary"
    >
      <div className="term-container flex items-center justify-between h-12">
        <button
          onClick={() => goTo("#top")}
          className="text-sm md:text-[0.92rem] term-focus flex items-center gap-2"
        >
          <span className="text-accent">{themeConfig.promptSymbol}</span>
          <span className="text-foreground">~/{profile.navBrand.toLowerCase().replace(/[^a-z]+/g, "-")}</span>
        </button>

        <ul className="hidden lg:flex items-center gap-1 text-xs">
          {navItems.map((item) => {
            const active = activeId === item.href;
            return (
              <li key={item.href}>
                <button
                  onClick={() => goTo(item.href)}
                  className={`px-2 py-1 transition-colors term-focus ${
                    active ? "text-accent" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="opacity-60">./</span>
                  <span>{item.label.toLowerCase().replace(/\s+/g, "-")}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline text-[0.7rem] text-muted-foreground tabular-nums">
            theme:{themeConfig.accent}
          </span>
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            className="lg:hidden p-1.5 term-focus border border-border hover:border-accent"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-md">
          <ul className="term-container py-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <button
                  onClick={() => goTo(item.href)}
                  className="py-1.5 text-left text-muted-foreground hover:text-accent w-full"
                >
                  <span className="opacity-60">./</span>
                  {item.label.toLowerCase().replace(/\s+/g, "-")}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
