import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useCallback, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { BlitzMark } from "./brand";
import { useServiceScroll } from "./motion";
import type { FeatureId, OpenFeature } from "./offerings";

const slides: ReadonlyArray<{
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  objectPosition?: string;
  href: string;
  feature?: FeatureId;
}> = [
  {
    id: "apercu-assistance",
    title: "Support à distance",
    caption: "Assistance technique à distance, 24 h/24 et 7 j/7.",
    image: "/images/blitz-support.webp",
    alt: "Un agent d’assistance BlitzPOS utilise un casque pendant un appel.",
    objectPosition: "43% 30%",
    href: "#assistance",
  },
  {
    id: "apercu-inventaire",
    title: "Gestion de l’inventaire",
    caption: "Suivez vos stocks au gramme près, avant et après cuisson.",
    image: "/images/blitz-inventaire.webp",
    alt: "Une balance de cuisine mesure des ingrédients en préparation.",
    objectPosition: "55% 25%",
    href: "#inventaire",
  },
  {
    id: "apercu-retraits",
    title: "Click & collect",
    caption: "Préparez les retraits à l’heure choisie par vos clients.",
    image: "/images/service-au-comptoir.webp",
    alt: "Une restauratrice prépare un repas à retirer près de sa caisse tactile.",
    objectPosition: "50% 34%",
    href: "#produits",
    feature: "click-collect",
  },
  {
    id: "apercu-commande-en-ligne",
    title: "Commande en ligne",
    caption: "Votre page de commande directe envoie chaque commande en caisse.",
    image: "/images/cartes/enligne.webp",
    alt: "Une commande en ligne affichée sur un téléphone près d’un sac à emporter.",
    href: "#commande-en-ligne",
  },
  {
    id: "apercu-commande-qr",
    title: "Commande par QR code",
    caption: "Vos clients scannent le QR code de leur table et commandent depuis leur téléphone.",
    image: "/images/cartes/qr.webp",
    alt: "Un menu de restaurant affiché sur un téléphone près du QR code de la table.",
    objectPosition: "center 32%",
    href: "#produits",
    feature: "commande-qr",
  },
  {
    id: "apercu-remote-order",
    title: "Remote order",
    caption: "Le serveur envoie la commande à la cuisine depuis une tablette fixée au mur de la salle.",
    image: "/images/blitz-remote-order.webp",
    alt: "Un serveur envoie la commande d’une table depuis une tablette fixée au mur.",
    objectPosition: "76% 38%",
    href: "#produits",
    feature: "remote-order",
  },
  {
    id: "apercu-pilotage",
    title: "Gestion à distance",
    caption: "Suivez les ventes, les pertes, les pointages et les écarts de caisse depuis votre téléphone.",
    image: "/images/blitz-pilotage.webp",
    alt: "Un restaurateur consulte un tableau de bord sur son ordinateur.",
    href: "#pilotage",
  },
  {
    id: "apercu-fidelite",
    title: "Système de fidélité",
    caption: "Suivez les visites de vos habitués et récompensez leur fidélité.",
    image: "/images/blitz-fidelite.webp",
    alt: "Un client présente sa carte de fidélité sur son téléphone au comptoir d’un café.",
    href: "#produits",
    feature: "fidelite",
  },
  {
    id: "apercu-acquisition",
    title: "Acquisition client",
    caption: "Vos achats confirmés orientent Facebook Ads et Instagram Ads.",
    image: "/images/cartes/optimisation.webp",
    alt: "Une commande confirmée reliée aux logos Facebook et Instagram.",
    href: "#module-ventes",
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

export function ServiceStory({ onFeature }: { onFeature: OpenFeature }) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const shown = hovered ?? active;
  const slide = slides[shown];
  const { feature } = slide;
  const syncActive = useCallback((index: number) => {
    setHovered(null);
    setActive(index);
  }, []);
  const selectStep = useServiceScroll(stageRef, listRef, slides.length, syncActive);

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
    <section className="service-story" id="services" aria-labelledby="story-title">
      <div className="story-stage" ref={stageRef}>
        <div className="story-grid" onPointerLeave={() => setHovered(null)}>
          <div className="story-content">
            <div className="story-heading">
              <h2 id="story-title">Pensé pour ce qui arrive en plein service.</h2>
              <p>Du premier ticket aux clients qui reviennent, gardez le service sous contrôle.</p>
            </div>
            <div className="story-window">
              <ol className="story-list" ref={listRef} aria-label="Services à explorer">
                {slides.map(({ id, title }, index) => (
                  <li className="story-step" key={id} data-active={shown === index}>
                    <button
                      ref={(node) => { buttonRefs.current[index] = node; }}
                      type="button"
                      aria-pressed={active === index}
                      tabIndex={active === index ? 0 : -1}
                      onClick={() => selectStep(index)}
                      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(index); }}
                      onKeyDown={(event) => handleKey(event, index)}
                    >
                      <span>{title}</span><ArrowRight aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <figure className="story-visual">
            {slides.map(({ id, image, alt, objectPosition }, index) => (
              <div key={id} className="story-frame" data-active={shown === index} aria-hidden={shown !== index}>
                <Image src={image} alt={alt} fill sizes="(max-width: 899px) 96vw, 42vw" style={{ objectPosition }} />
              </div>
            ))}
            <figcaption className="story-caption">
              <a href={slide.href} aria-haspopup={feature ? "dialog" : undefined} onClick={feature ? (event) => onFeature(feature, event) : undefined}>
                <BlitzMark />
                <span>{slide.caption}</span>
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
