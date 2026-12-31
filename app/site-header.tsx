"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { contact, navigation, publicPath, splitFullName } from "./data";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const isHome = pathname === "/" || pathname === "";
  const { firstNames, lastName } = splitFullName(contact.name);

  return (
    <header className="site-header">
      <div className="site-header__inner page-width">
        <Link className="site-header__name" href={isHome ? "#top" : "/"} aria-label={`${contact.name}, back to top`}>
          <strong className="site-header__wordmark">
            {firstNames}
            {lastName ? (
              <>
                {" "}
                <em>{lastName}</em>
              </>
            ) : null}
          </strong>
          <span>PORTFOLIO · 2026</span>
        </Link>

        <div className="site-header__actions">
          <a className="site-header__cv" href={publicPath(contact.resume)} target="_blank" rel="noreferrer">
            View CV <span aria-hidden="true">↗</span>
          </a>
          <ThemeToggle />
        </div>

        <nav className="site-nav" aria-label="Main navigation">
          {navigation.map((item) => {
            const isSection = item.href.startsWith("#");
            const isActiveRoute = !isSection && pathname.startsWith(item.href.replace(/\/$/, ""));

            if (isSection && isHome) {
              return (
                <a key={item.href} href={item.href}>
                  <span className="site-nav__index">{item.index}</span>
                  {item.label}
                </a>
              );
            }

            const targetHref = isSection ? `/${item.href}` : item.href;
            return (
              <Link
                key={item.href}
                href={targetHref}
                className={isActiveRoute ? "is-active" : undefined}
                aria-current={isActiveRoute ? "page" : undefined}
              >
                <span className="site-nav__index">{item.index}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
