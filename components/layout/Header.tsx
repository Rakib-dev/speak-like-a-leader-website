"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { mainNav } from "@/content/navigation";
import { cn } from "@/lib/cn";

/**
 * Site header: sticky, with a Programmes dropdown on desktop and a full-screen menu on mobile.
 * Keyboard: Escape closes any open menu; focus moves into the mobile menu when it opens
 * and back to the menu button when it closes.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLLIElement>(null);
  /** True while the dropdown is open because the mouse is over it, so a click doesn't immediately close it. */
  const openedByHover = useRef(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Close menus whenever the page changes (React's recommended "adjust state during render" pattern).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
    setDropdownOpen(false);
  }

  // Subtle border and shadow once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape key, outside clicks, body scroll lock and focus handling.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
      setDropdownOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdownOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (mobileOpen) mobilePanelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 isolate border-b transition-[border-color,box-shadow] duration-300",
        scrolled ? "border-line shadow-[0_6px_24px_-18px_rgb(21_43_54/0.5)]" : "border-transparent",
      )}
    >
      {/* Frosted background on its own layer: a blur on the header itself would trap the fixed mobile menu inside it */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-ivory/92 backdrop-blur-md" />
      <div className="mx-auto flex h-[4.5rem] w-full max-w-site items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-10">
        <Link href="/" className="rounded-xs">
          <Logo />
          <span className="sr-only">, home</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) =>
              item.children ? (
                <li
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => {
                    if (!dropdownOpen) openedByHover.current = true;
                    setDropdownOpen(true);
                  }}
                  onMouseLeave={() => {
                    openedByHover.current = false;
                    setDropdownOpen(false);
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-controls="programmes-menu"
                    onClick={() => {
                      if (openedByHover.current) {
                        openedByHover.current = false; // first click after hovering keeps it open
                        return;
                      }
                      setDropdownOpen((o) => !o);
                    }}
                    className={cn(
                      "flex items-center gap-1 rounded-xs px-3.5 py-2 text-[0.95rem] font-medium transition-colors hover:text-gold-deep",
                      isActive(item.href) ? "text-gold-deep" : "text-navy",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden
                      strokeWidth={1.75}
                      className={cn("size-4 transition-transform duration-200", dropdownOpen && "rotate-180")}
                    />
                  </button>
                  <div
                    id="programmes-menu"
                    hidden={!dropdownOpen}
                    className="absolute top-full left-1/2 w-[34rem] -translate-x-1/2 pt-3"
                  >
                    <div className="rounded-card border border-line bg-white p-3 shadow-lift">
                      <ul className="grid grid-cols-2 gap-1">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              aria-current={pathname === child.href ? "page" : undefined}
                              className="block rounded-xs p-4 transition-colors hover:bg-ivory"
                            >
                              <span className="block font-display font-bold text-navy">{child.label}</span>
                              <span className="mt-1 block text-sm leading-snug text-ink-muted">
                                {child.description}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={item.href}
                        className="mt-1 flex items-center justify-between rounded-xs border-t border-line px-4 pt-4 pb-2 text-sm font-semibold text-navy hover:text-gold-deep"
                      >
                        Compare all programmes
                        <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
                      </Link>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "rounded-xs px-3.5 py-2 text-[0.95rem] font-medium transition-colors hover:text-gold-deep",
                      isActive(item.href) ? "text-gold-deep" : "text-navy",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {/* Wrapped so "hidden" doesn't clash with the button's own display style */}
          <span className="hidden sm:block">
            <Button href="/contact" size="sm">
              Enquire
            </Button>
          </span>
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex size-11 items-center justify-center rounded-xs text-navy hover:bg-ivory-200 lg:hidden"
          >
            {mobileOpen ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={mobilePanelRef}
        hidden={!mobileOpen}
        data-surface="dark"
        className="fixed inset-x-0 top-[4.5rem] bottom-0 overflow-y-auto bg-navy text-ivory lg:hidden"
      >
        <nav aria-label="Mobile" className="flex min-h-full flex-col px-5 pt-6 pb-10 sm:px-8">
          <ul className="divide-y divide-line-dark border-b border-line-dark">
            {mainNav.map((item) => (
              <li key={item.href} className="py-1">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between py-4 font-display text-2xl font-bold",
                    isActive(item.href) && "text-gold",
                  )}
                >
                  {item.label}
                  <ArrowRight aria-hidden className="size-5 text-gold" strokeWidth={1.5} />
                </Link>
                {item.children && (
                  <ul className="mb-4 grid gap-1 border-l border-line-dark pl-4">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          aria-current={pathname === child.href ? "page" : undefined}
                          className="block py-2 text-mist hover:text-ivory"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <Button href="/contact" variant="gold" size="lg" arrow>
              Enquire now
            </Button>
            <Button href="/corporate-training" variant="outline-light" size="lg">
              Corporate training
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
