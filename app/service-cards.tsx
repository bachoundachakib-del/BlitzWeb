import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BlitzMark } from "./brand";
import type { FeatureId } from "./offerings";

type ServiceCard = {
  image: string;
  title: string;
  description: string;
  href: string;
  feature?: FeatureId;
};

const cards: readonly ServiceCard[] = [
  {
    image: "caisse",
    title: "Point de vente",
    description: "Prenez les commandes en caisse, même hors ligne.",
    href: "#produits",
    feature: "caisse",
  },
  {
    image: "qr",
    title: "Remote order",
    description: "Vos clients commandent à table par QR code.",
    href: "#produits",
    feature: "commande-qr",
  },
  {
    image: "kds",
    title: "Écran cuisine (KDS)",
    description: "Organisez les articles par catégorie pendant le rush.",
    href: "#service",
  },
  {
    image: "enligne",
    title: "Commande en ligne",
    description: "Les commandes de votre site arrivent directement en caisse.",
    href: "#produits",
    feature: "commande-en-ligne",
  },
  {
    image: "inventaire",
    title: "Gestion de l’inventaire",
    description: "Suivez le stock et les poids de cuisson au gramme près.",
    href: "#inventaire",
  },
  {
    image: "optimisation",
    title: "Optimisation des ventes",
    description: "Utilisez vos achats confirmés dans Facebook Ads et Instagram Ads.",
    href: "#module-ventes",
  },
  {
    image: "analytics",
    title: "Analytics",
    description: "Comparez vos ventes, vos marges et vos heures de pointe.",
    href: "#produits",
    feature: "analytics",
  },
  {
    image: "chaines",
    title: "Chaînes de restaurants",
    description: "Comparez les ventes et la consommation de chaque adresse.",
    href: "#multi-etablissements",
  },
];

export function ServiceCards({ onFeature }: { onFeature: (id: FeatureId) => void }) {
  return (
    <section className="container service-catalog" id="offres" aria-labelledby="catalog-title" tabIndex={-1}>
      <div className="catalog-heading" data-scroll-reveal>
        <p className="eyebrow"><BlitzMark /> PRODUITS BLITZPOS</p>
        <h2 id="catalog-title">Tout ce qui fait tourner votre restaurant.</h2>
      </div>
      <ul className="service-card-list">
        {cards.map(({ image, title, description, href, feature }) => (
          <li key={image}>
            <a className="service-card-link" href={href} onClick={feature ? () => onFeature(feature) : undefined}>
              <Image
                src={`/images/cartes/${image}.webp`}
                alt=""
                fill
                sizes="(max-width: 365px) 90vw, (max-width: 970px) 46vw, 300px"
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
