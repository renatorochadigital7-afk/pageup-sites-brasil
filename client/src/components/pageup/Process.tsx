import { ArrowRight } from "lucide-react";
import { PageCopy } from "../../content/pageup";

const generatedProcess = "/manus-storage/public/async-images/PCP4qGnCu4BlydfKUfVv7w/image-2.webp";

type Props = { copy: PageCopy };

export default function Process({ copy }: Props) {
  return (
    <section className="section process-section" id="processo" aria-labelledby="process-title">
      <div className="section__inner process-layout">
        <div className="process-copy" data-reveal>
          <div className="eyebrow"><span className="eyebrow__dot" />{copy.process.eyebrow}</div>
          <h2 id="process-title">{copy.process.title.split("\n").map((line, index) => <span key={line}>{index === 1 ? <em>{line}</em> : line}<br /></span>)}</h2>
          <p className="process-copy__intro">{copy.process.description}</p>
          <div className="process-steps">
            {copy.process.steps.map((step, index) => (
              <div className="process-step" key={step.number}>
                <span className="process-step__number">{step.number}</span>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
                {index < copy.process.steps.length - 1 && <ArrowRight className="process-step__arrow" size={18} aria-hidden="true" />}
              </div>
            ))}
          </div>
        </div>
        <figure className="process-visual" data-reveal>
          <img src={generatedProcess} alt={copy.process.imageAlt} loading="lazy" />
          <figcaption><span className="process-visual__mark">P.</span>{copy.process.imageCaption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
