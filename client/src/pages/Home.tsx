import { useEffect } from "react";
import Hero from "../components/pageup/Hero";
import Plans from "../components/pageup/Plans";
import Portfolio from "../components/pageup/Portfolio";
import Process from "../components/pageup/Process";
import SiteFooter from "../components/pageup/SiteFooter";
import SiteHeader from "../components/pageup/SiteHeader";
import { Locale, pageContent } from "../content/pageup";
import "./pageup.css";

const locale: Locale = typeof window !== "undefined" && window.location.pathname.startsWith("/pt") ? "pt" : "br";
const copy = pageContent[locale];

export default function Home() {
  useEffect(() => {
    document.documentElement.lang = copy.htmlLang;
    document.title = copy.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = copy.description;
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = copy.title;
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = copy.description;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`pageup-site pageup-site--${locale}`}>
      <a className="skip-link" href="#conteudo">Saltar para o conteúdo</a>
      <SiteHeader locale={locale} copy={copy} />
      <main id="conteudo">
        <Hero locale={locale} copy={copy} />
        <Portfolio locale={locale} copy={copy} />
        <Plans locale={locale} copy={copy} />
        <Process copy={copy} />
      </main>
      <SiteFooter copy={copy} />
    </div>
  );
}
