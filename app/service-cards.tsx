import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { FeatureId, OpenFeature } from "./offerings";

type ServiceCard = {
  image: string;
  objectPosition?: string;
  title: string;
  description: string;
  href: string;
  feature?: FeatureId;
};

const cards: readonly ServiceCard[] = [
  {
    image: "/images/cartes/caisse.webp",
    title: "Point de vente",
    description: "Prenez les commandes en caisse, même hors ligne.",
    href: "#produits",
    feature: "caisse",
  },
  {
    image: "/images/blitz-remote-order.webp",
    objectPosition: "89% center",
    title: "Remote order",
    description: "Envoyez les commandes depuis une tablette en salle.",
    href: "#produits",
    feature: "remote-order",
  },
  {
    image: "/images/cartes/kds.webp",
    title: "Écran cuisine (KDS)",
    description: "Organisez les articles par catégorie pendant le rush.",
    href: "#service",
  },
  {
    image: "/images/cartes/enligne.webp",
    title: "Commande en ligne",
    description: "Les commandes de votre site arrivent directement en caisse.",
    href: "#produits",
    feature: "commande-en-ligne",
  },
  {
    image: "/images/cartes/inventaire.webp",
    title: "Gestion de l’inventaire",
    description: "Suivez le stock et les poids de cuisson au gramme près.",
    href: "#inventaire",
  },
  {
    image: "/images/cartes/optimisation.webp",
    title: "Optimisation des ventes",
    description: "Utilisez vos achats confirmés dans Facebook Ads et Instagram Ads.",
    href: "#module-ventes",
  },
  {
    image: "/images/cartes/analytics.webp",
    title: "Analytics",
    description: "Comparez vos ventes, vos marges et vos heures de pointe.",
    href: "#produits",
    feature: "analytics",
  },
  {
    image: "/images/cartes/chaines.webp",
    title: "Chaînes de restaurants",
    description: "Comparez les ventes et la consommation de chaque adresse.",
    href: "#multi-etablissements",
  },
];

export function ServiceCards({ onFeature }: { onFeature: OpenFeature }) {
  return (
    <section className="container service-catalog" id="offres" aria-labelledby="catalog-title" tabIndex={-1}>
      <div className="catalog-heading" data-scroll-reveal>
        <h2 id="catalog-title">Tout ce qui fait tourner votre restaurant.</h2>
      </div>
      <ul className="service-card-list">
        {cards.map(({ image, objectPosition, title, description, href, feature }) => (
          <li key={image}>
            <a className="service-card-link" href={href} aria-haspopup={feature ? "dialog" : undefined} onClick={feature ? (event) => onFeature(feature, event) : undefined}>
              <Image
                src={image}
                alt=""
                fill
                sizes="(max-width: 365px) 90vw, (max-width: 970px) 46vw, 300px"
                style={{ objectPosition }}
              />
              <span className="service-card-affordance" aria-hidden="true"><ArrowRight size={23} /></span>
              <div className="service-card-copy">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
