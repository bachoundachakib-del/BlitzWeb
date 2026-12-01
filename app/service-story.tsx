import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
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
  const listRef = useRef<HTMLOListElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useServiceScroll(listRef, visualRef, setActive);

  return (
    <section className="container service-story" id="services" aria-labelledby="story-title" tabIndex={-1}>
      <div className="story-heading" data-scroll-reveal>
        <p className="eyebrow"><BlitzMark /> LES SERVICES BLITZPOS</p>
        <h2 id="story-title">Ce qui se passe pendant le rush.</h2>
      </div>
      <div className="story-grid">
        <div className="story-visual" ref={visualRef}>
          {slides.map(({ id, image, alt, caption }, index) => (
            <figure key={id} className="story-frame" data-active={active === index} aria-hidden={active !== index}>
              <Image src={image} alt={alt} fill sizes="(max-width: 760px) 92vw, 690px" />
              <figcaption><BlitzMark /> <span>{caption}</span></figcaption>
            </figure>
          ))}
        </div>
        <ol className="story-list" ref={listRef}>
          {slides.map(({ id, title, description, href, feature }, index) => (
            <li className="story-step" id={id} key={id} data-active={active === index}>
              <div className="story-step-mark"><BlitzMark /></div>
              <div>
                <h3><a href={href} onClick={feature ? () => onFeature(feature) : undefined}>{title}</a></h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
