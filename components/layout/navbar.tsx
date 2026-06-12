"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Inter, Source_Serif_4 } from "next/font/google";
import { layoutText } from "@/components/layout/localization-text";
import { navbarStyles } from "@/components/layout/navbar.styles";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["700"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["600"],
});

export function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [theme, setTheme] = useState<"dark" | "light">("light");

  const openMenu = useCallback(() => {
    setIsMenuOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const toggleSearch = useCallback(() => {
    setIsSearchOpen((current) => !current);
  }, []);

  const applyTheme = useCallback((nextTheme: "dark" | "light") => {
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("theme", nextTheme);
    setTheme(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    applyTheme(theme === "dark" ? "light" : "dark");
  }, [applyTheme, theme]);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const currentTheme = storedTheme === "dark" || storedTheme === "light"
      ? storedTheme
      : prefersDark
        ? "dark"
        : "light";

    const params = new URLSearchParams(window.location.search);
    const initialSearch = params.get("q") ?? "";
    document.documentElement.dataset.theme = currentTheme;

    window.requestAnimationFrame(() => {
      setTheme(currentTheme);
      setSearchQuery(initialSearch);
      setIsSearchOpen(Boolean(initialSearch));
    });
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const url = new URL(window.location.href);
      const query = searchQuery.trim();

      if (query) {
        url.searchParams.set("q", query);
      } else {
        url.searchParams.delete("q");
      }

      window.history.replaceState(null, "", `${url.pathname}${url.search}`);
      window.dispatchEvent(new Event("news-search-change"));
    }, 300);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [searchQuery]);

  return (
    <header className={navbarStyles.header}>
      <nav
        aria-label="Primary navigation"
        className={navbarStyles.nav}
      >
        <Link
          href="/"
          className={`${sourceSerif.className} shrink-0 align-middle text-[1rem] font-bold leading-6 tracking-[-0.025rem] uppercase sm:text-xl sm:tracking-tight`}
        >
          {layoutText.brand.navName}
        </Link>

        <ul className={navbarStyles.navList}>
          {layoutText.navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === item.href
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`${inter.className} ${navbarStyles.navLink} ${
                    isActive
                      ? navbarStyles.navLinkActive
                      : navbarStyles.navLinkInactive
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="size-4 shrink-0 bg-current"
                    style={{
                      WebkitMaskImage: `url(${item.icon})`,
                      WebkitMaskPosition: "center",
                      WebkitMaskRepeat: "no-repeat",
                      WebkitMaskSize: "contain",
                      maskImage: `url(${item.icon})`,
                      maskPosition: "center",
                      maskRepeat: "no-repeat",
                      maskSize: "contain",
                    }}
                  />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className={navbarStyles.actionGroup}>
          <button
            type="button"
            aria-label={layoutText.navControls.search}
            aria-expanded={isSearchOpen}
            onClick={toggleSearch}
            className={navbarStyles.iconButton}
          >
            <span
              aria-hidden="true"
              className={navbarStyles.searchIcon}
              style={{
                WebkitMaskImage: "url(/assets/search-icon.svg)",
                WebkitMaskPosition: "center",
                WebkitMaskRepeat: "no-repeat",
                WebkitMaskSize: "contain",
                maskImage: "url(/assets/search-icon.svg)",
                maskPosition: "center",
                maskRepeat: "no-repeat",
                maskSize: "contain",
              }}
            />
          </button>
          <button
            type="button"
            aria-label={layoutText.navControls.openMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navbar-menu"
            onClick={openMenu}
            className={navbarStyles.mobileMenuButton}
          >
            <span
              aria-hidden="true"
              className={navbarStyles.mobileMenuIcon}
              style={{
                WebkitMaskImage: "url(/assets/hamburger-icon.svg)",
                WebkitMaskPosition: "center",
                WebkitMaskRepeat: "no-repeat",
                WebkitMaskSize: "contain",
                maskImage: "url(/assets/hamburger-icon.svg)",
                maskPosition: "center",
                maskRepeat: "no-repeat",
                maskSize: "contain",
              }}
            />
          </button>
          <button
            type="button"
            aria-label={layoutText.navControls.toggleTheme}
            onClick={toggleTheme}
            className={navbarStyles.themeButton}
          >
            <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
          </button>
          <button
            type="button"
            className={navbarStyles.desktopSubscribe}
          >
            {layoutText.subscribeLabel}
          </button>
        </div>
      </nav>

      {isMenuOpen ? (
        <div className="fixed inset-0 z-50 sm:hidden">
          <button
            type="button"
            aria-label={layoutText.navControls.closeMenuBackdrop}
            className="absolute inset-0 bg-foreground/30"
            onClick={closeMenu}
          />
          <aside
            id="mobile-navbar-menu"
            aria-label="Mobile menu"
            className="absolute right-0 top-0 flex h-full w-70 flex-col gap-6 bg-background px-4 py-5 text-foreground shadow-xl"
          >
            <div className="flex items-center justify-between">
              <span
                className={`${sourceSerif.className} text-[1rem] font-bold leading-6 tracking-[-0.025rem] uppercase`}
              >
                {layoutText.brand.navName}
              </span>
              <button
                type="button"
                className="flex size-10 items-center justify-center text-sm font-medium"
                onClick={closeMenu}
              >
                {layoutText.navControls.closeMenu}
              </button>
            </div>

            <button
              type="button"
              className={navbarStyles.drawerSubscribe}
            >
              {layoutText.subscribeLabel}
            </button>

            <div>
              <p className="mb-3 text-sm font-medium text-muted-foreground">
                {layoutText.appearance.label}
              </p>
              <div className="grid grid-cols-2 rounded-full border border-border p-1">
                <button
                  type="button"
                  onClick={() => applyTheme("light")}
                  className={`rounded-full px-3 py-2 text-sm font-medium ${
                    theme === "light"
                      ? "bg-brand text-background"
                      : "text-foreground"
                  }`}
                >
                  {layoutText.appearance.light}
                </button>
                <button
                  type="button"
                  onClick={() => applyTheme("dark")}
                  className={`rounded-full px-3 py-2 text-sm font-medium ${
                    theme === "dark"
                      ? "bg-brand text-background"
                      : "text-foreground"
                  }`}
                >
                  {layoutText.appearance.dark}
                </button>
              </div>
            </div>
          </aside>
        </div>
      ) : null}

      {isSearchOpen ? (
        <div className={navbarStyles.searchPanel}>
          <div className={navbarStyles.searchPanelInner}>
            <input
              aria-label={layoutText.navControls.search}
              autoFocus
              className={`${inter.className} ${navbarStyles.searchInput}`}
              onChange={(event) => setSearchQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setIsSearchOpen(false);
                }
              }}
              placeholder="Search headlines"
              type="search"
              value={searchQuery}
            />
          </div>
        </div>
      ) : null}
    </header>
  );
}
