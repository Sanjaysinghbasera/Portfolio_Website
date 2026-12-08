import { contact, navigation, publicPath } from "./data";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner page-width">
        <a className="site-header__name" href="#top" aria-label={`${contact.name}, back to top`}>
          {contact.name}
          <span>PORTFOLIO · 2026</span>
        </a>

        <a className="site-header__cv" href={publicPath(contact.resume)} target="_blank" rel="noreferrer">
          View CV <span aria-hidden="true">↗</span>
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              <span className="site-nav__index">{item.index}</span>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
