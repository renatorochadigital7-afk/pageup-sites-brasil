import { ArrowUpRight, MessageCircle } from "lucide-react";
import { PageCopy, whatsappUrl } from "../../content/pageup";

type Props = { copy: PageCopy };

export default function SiteFooter({ copy }: Props) {
  return (
    <>
      <section className="contact-section" id="contato" aria-labelledby="contact-title">
        <div className="contact-section__inner" data-reveal>
          <div className="contact-section__content">
            <div className="eyebrow"><span className="eyebrow__dot" />{copy.contact.eyebrow}</div>
            <h2 id="contact-title">{copy.contact.title}</h2>
            <p>{copy.contact.description}</p>
            <a className="button button--primary button--contact" href={whatsappUrl(copy.contact.shortMessage)} target="_blank" rel="noreferrer">{copy.contact.cta}<ArrowUpRight size={17} aria-hidden="true" /></a>
            <span className="contact-section__reassurance">{copy.contact.reassurance}</span>
          </div>
          <div className="contact-section__signature" aria-hidden="true"><span>PageUp</span><i>Sites</i><b>↑</b></div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <a className="brand brand--footer" href="#inicio" aria-label="PageUp Sites — voltar ao início">
            <img src="/brand/pageup-sites-mark.svg" width="42" height="42" alt="" />
            <span className="brand__copy"><strong>PageUp<span>Sites</span></strong><small>{copy.footer.tagline}</small></span>
          </a>
          <div className="site-footer__nav"><span>{copy.footer.navigation}</span><a href="#projetos">{copy.nav.projects}</a><a href="#solucoes">{copy.nav.plans}</a><a href="#processo">{copy.nav.process}</a></div>
          <a className="site-footer__whatsapp" href={whatsappUrl(copy.contact.shortMessage)} target="_blank" rel="noreferrer"><MessageCircle size={16} aria-hidden="true" />WhatsApp<ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
        <div className="site-footer__bottom"><span>© {new Date().getFullYear()} {copy.footer.rights}</span><a href="#inicio">Voltar ao topo ↑</a></div>
      </footer>
    </>
  );
}
