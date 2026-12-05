"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useLearner } from "@/components/LearnerProvider";
import { LANGUAGES, SUPPORTED_LANGUAGES, type LangCode } from "@/lib/i18n/languages";

export function AppHeader() {
  const pathname = usePathname();
  const { user, ui, nativeLang, selectNativeLang, logout } = useLearner();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: ui.navHome },
    { href: "/learn", label: ui.navLessons },
    { href: "/vocabulary", label: ui.navWords },
    { href: "/progress", label: ui.navProgress },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Zone 1: Brand */}
        <div className="flex shrink-0 items-center gap-3">
          <Logo href="/" />
        </div>

        {/* Zone 2: Primary navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-cobalt-soft text-cobalt"
                    : "text-mute hover:bg-sunk hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Compact utility cluster */}
        <div className="flex shrink-0 items-center gap-2">
          <label className="hidden items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink sm:inline-flex">
            <Globe size={14} className="shrink-0 text-cobalt" aria-hidden="true" />
            <span className="sr-only">{ui.changeNativeLang}</span>
            <select
              aria-label={ui.changeNativeLang}
              value={nativeLang}
              onChange={(e) => selectNativeLang(e.target.value as LangCode)}
              className="cursor-pointer bg-transparent text-xs font-semibold text-ink focus:outline-none"
            >
              {SUPPORTED_LANGUAGES.map((code) => (
                <option key={code} value={code} className="bg-surface text-ink">
                  {LANGUAGES[code].nativeName}
                </option>
              ))}
            </select>
          </label>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => void logout()}
            className="btn-ghost hidden whitespace-nowrap !px-3 !py-1.5 text-xs sm:inline-flex"
            title={`${ui.signOut} (${user.username})`}
          >
            <LogOut size={14} aria-hidden="true" />
            <span>{ui.signOut}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink md:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="border-t border-line bg-surface px-4 py-4 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    active ? "bg-cobalt-soft text-cobalt" : "text-ink hover:bg-sunk"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
            <label className="flex items-center gap-2 text-sm font-medium text-ink">
              <Globe size={15} className="text-cobalt" aria-hidden="true" />
              <select
                aria-label={ui.changeNativeLang}
                value={nativeLang}
                onChange={(e) => {
                  selectNativeLang(e.target.value as LangCode);
                  setMenuOpen(false);
                }}
                className="rounded-lg border border-line bg-paper px-2.5 py-1.5 text-sm font-semibold text-ink"
              >
                {SUPPORTED_LANGUAGES.map((code) => (
                  <option key={code} value={code}>
                    {LANGUAGES[code].nativeName}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={() => void logout()}
              className="btn-ghost whitespace-nowrap !px-3 !py-1.5 text-xs"
            >
              <LogOut size={14} aria-hidden="true" />
              <span>{ui.signOut}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
