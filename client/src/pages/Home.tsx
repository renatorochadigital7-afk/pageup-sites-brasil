import { useEffect } from "react";
import Hero from "../components/pageup/Hero";
import Plans from "../components/pageup/Plans";
import Portfolio from "../components/pageup/Portfolio";
import Process from "../components/pageup/Process";
import SiteFooter from "../components/pageup/SiteFooter";
import SiteHeader from "../components/pageup/SiteHeader";
import { pageCopy } from "../content/pageup";
import "./pageup.css";

export default function Home() {
  useEffect(() => {
    document.documentElement.lang = pageCopy.htmlLang;
    document.title = pageCopy.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = pageCopy.description;
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = pageCopy.title;
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = pageCopy.description;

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
    <div className="pageup-site pageup-site--br">
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <SiteHeader copy={pageCopy} />
      <main id="conteudo">
        <Hero copy={pageCopy} />
        <Portfolio copy={pageCopy} />
        <Plans copy={pageCopy} />
        <Process copy={pageCopy} />
      </main>
      <SiteFooter copy={pageCopy} />
    </div>
  );
}
