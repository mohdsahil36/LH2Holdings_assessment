"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import Image from "next/image";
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

  const openMenu = useCallback(() => {
    setIsMenuOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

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
            className={navbarStyles.iconButton}
          >
            <Image
              src="/assets/search-icon.svg"
              alt=""
              width={16}
              height={16}
              className="size-5"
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
            <Image
              src="/assets/hamburger-icon.svg"
              alt=""
              width={20}
              height={20}
              className="size-5"
            />
          </button>
          <button
            type="button"
            aria-label={layoutText.navControls.toggleTheme}
            className={navbarStyles.themeButton}
          >
            <span aria-hidden="true">☾</span>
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
                  className="rounded-full bg-brand px-3 py-2 text-sm font-medium text-background"
                >
                  {layoutText.appearance.light}
                </button>
                <button
                  type="button"
                  className="rounded-full px-3 py-2 text-sm font-medium text-foreground"
                >
                  {layoutText.appearance.dark}
                </button>
              </div>
            </div>
          </aside>
        </div>
      ) : null}
    </header>
  );
}
