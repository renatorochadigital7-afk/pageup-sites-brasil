import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { PageCopy, Locale, whatsappUrl } from "../../content/pageup";

type Props = { locale: Locale; copy: PageCopy };

export default function SiteHeader({ locale, copy }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand" href="#inicio" aria-label="PageUp Sites — início" onClick={closeMenu}>
          <img src="/brand/pageup-sites-mark.svg" width="42" height="42" alt="" />
          <span className="brand__copy">
            <strong>PageUp<span>Sites</span></strong>
            <small>{copy.footer.tagline}</small>
          </span>
        </a>

        <nav className={`site-nav${menuOpen ? " site-nav--open" : ""}`} id="main-navigation" aria-label="Navegação principal">
          <a href="#projetos" onClick={closeMenu}>{copy.nav.projects}</a>
          <a href="#solucoes" onClick={closeMenu}>{copy.nav.plans}</a>
          <a href="#processo" onClick={closeMenu}>{copy.nav.process}</a>
          <a className="site-nav__mobile-contact" href={whatsappUrl(copy.contact.shortMessage)} target="_blank" rel="noreferrer" onClick={closeMenu}>
            {copy.nav.contact}<ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>

        <div className="site-header__actions">
          <div className="locale-switch" aria-label="Escolha a versão regional">
            <a href="/" className={locale === "br" ? "locale-switch__option is-active" : "locale-switch__option"} aria-current={locale === "br" ? "page" : undefined} aria-label="Português do Brasil">BR</a>
            <a href="/pt" className={locale === "pt" ? "locale-switch__option is-active" : "locale-switch__option"} aria-current={locale === "pt" ? "page" : undefined} aria-label="Português de Portugal">PT</a>
          </div>
          <a className="button button--header" href={whatsappUrl(copy.contact.shortMessage)} target="_blank" rel="noreferrer">
            {copy.nav.contact}<ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button className="mobile-menu-button" type="button" aria-label={menuOpen ? "Fechar navegação" : "Abrir navegação"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((value) => !value)}>
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
