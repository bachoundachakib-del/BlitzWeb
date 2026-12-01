import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { BlitzMark } from "./brand";
import { useServiceScroll } from "./motion";
import type { FeatureId } from "./offerings";

const slides: ReadonlyArray<{
  id: string;
  title: string;
  description: string;
  caption: string;
  image: string;
  alt: string;
  href: string;
  feature?: FeatureId;
}> = [
  {
    id: "apercu-hors-ligne",
    title: "Mode hors ligne",
    description: "Saisissez vos commandes en caisse même pendant une coupure Internet.",
    caption: "Votre caisse reste utilisable même sans Internet.",
    image: "/images/cartes/caisse.webp",
    alt: "Une caisse tactile sur le comptoir d’un restaurant.",
    href: "#produits",
    feature: "caisse",
  },
  {
    id: "apercu-assistance",
    title: "Assistance 24/7",
    description: "Notre équipe peut intervenir à distance depuis BlitzPOS si vous êtes bloqué.",
    caption: "Recevez une aide technique à distance, de jour comme de nuit.",
    image: "/images/blitz-support.webp",
    alt: "Un agent d’assistance BlitzPOS utilise un casque pendant un appel.",
    href: "#assistance",
  },
  {
    id: "apercu-cuisine",
    title: "Écran cuisine",
    description: "Regroupez les tickets et filtrez les articles par catégorie pendant le rush.",
    caption: "Du grill aux boissons, chaque cuisinier voit ce qu’il doit préparer.",
    image: "/images/blitz-cuisine.webp",
    alt: "Un cuisinier prépare une commande près de l’écran cuisine.",
    href: "#service",
  },
  {
    id: "apercu-retraits",
    title: "Click & collect",
    description: "Les commandes du site arrivent en caisse avec leur heure de retrait.",
    caption: "Votre équipe prépare chaque retrait avant l’arrivée du client.",
    image: "/images/service-au-comptoir.webp",
    alt: "Une restauratrice prépare un repas à retirer près de sa caisse tactile.",
    href: "#produits",
    feature: "click-collect",
  },
  {
    id: "apercu-inventaire",
    title: "Inventaire au gramme près",
    description: "Comparez vos quantités en stock, jusqu’au poids avant et après cuisson.",
    caption: "Distinguez les écarts de stock de la perte de poids à la cuisson.",
    image: "/images/blitz-inventaire.webp",
    alt: "Une balance de cuisine mesure des ingrédients en préparation.",
    href: "#inventaire",
  },
  {
    id: "apercu-pilotage",
    title: "Pilotage à distance",
    description: "Consultez le chiffre d’affaires, les rapports de fin de journée et les stocks.",
    caption: "Retrouvez les chiffres de vos établissements où que vous soyez dans le monde.",
    image: "/images/blitz-pilotage.webp",
    alt: "Un restaurateur consulte un tableau de bord sur son ordinateur.",
    href: "#pilotage",
  },
];

const benefits = [
  "Toutes vos commandes, du comptoir au web",
  "Des stocks suivis jusqu’au poids après cuisson",
  "Vos ventes et vos opérations de caisse à distance",
];

export function ServiceIntro({ demoButton }: { demoButton: ReactNode }) {
  return (
    <section className="container service-intro" aria-labelledby="service-intro-title">
      <div className="service-intro-panel" data-scroll-reveal>
        <BlitzMark className="service-intro-mark" />
        <div className="service-intro-copy">
          <h2 id="service-intro-title">Du premier ticket au dernier encaissement.</h2>
          <div className="service-intro-actions">
            {demoButton}
            <a className="button button-brand" href="#services">Parcourir les services</a>
          </div>
        </div>
        <ul className="service-intro-benefits">
          {benefits.map((benefit) => (
            <li key={benefit}><BlitzMark /> <span>{benefit}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ServiceStory({ onFeature }: { onFeature: (id: FeatureId) => void }) {
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const slide = slides[active];
  const { feature } = slide;
  const selectStep = useServiceScroll(panelRef, listRef, slides.length, setActive);

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = slides.length - 1;
    const destinations: Record<string, number> = {
      ArrowUp: Math.max(0, index - 1),
      ArrowDown: Math.min(last, index + 1),
      Home: 0,
      End: last,
    };
    const next = destinations[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectStep(next);
    buttonRefs.current[next]?.focus({ preventScroll: true });
  }

  return (
    <section className="container service-story" id="services" aria-labelledby="story-title" tabIndex={-1}>
      <div className="story-grid" ref={panelRef}>
        <div className="story-content">
          <div className="story-heading">
            <h2 id="story-title">Pensé pour ce qui arrive en plein service.</h2>
            <p>De la coupure Internet au ticket qui s’accumule, BlitzPOS vous aide à garder le service en mouvement.</p>
          </div>
          <div className="story-window">
            <ol className="story-list" ref={listRef} aria-label="Services à explorer">
              {slides.map(({ id, title }, index) => (
                <li className="story-step" key={id} data-active={active === index}>
                  <button
                    ref={(node) => { buttonRefs.current[index] = node; }}
                    type="button"
                    aria-pressed={active === index}
                    tabIndex={active === index ? 0 : -1}
                    onClick={() => selectStep(index)}
                    onKeyDown={(event) => handleKey(event, index)}
                  >
                    <span>{title}</span><BlitzMark />
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="story-detail">
            <p>{slide.description}</p>
            <a href={slide.href} onClick={feature ? () => onFeature(feature) : undefined}>Voir le service</a>
          </div>
        </div>
        <div className="story-visual">
          {slides.map(({ id, image, alt, caption }, index) => (
            <figure key={id} className="story-frame" data-active={active === index} aria-hidden={active !== index}>
              <Image src={image} alt={alt} fill sizes="(max-width: 899px) 92vw, 690px" />
              <figcaption><BlitzMark /> <span>{caption}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
