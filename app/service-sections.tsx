import { Check, ChefHat, LayoutGrid, ShieldCheck, ShoppingBag, Target, TrendingUp } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { useContentMotion } from "./motion";
import type { OpenFeature } from "./offerings";

const kitchenCategories = ["Grill", "Accompagnements", "Boissons"] as const;
type KitchenCategory = (typeof kitchenCategories)[number];

const kitchenGroups = {
  Grill: [
    { name: "Smash burger", quantity: 2, ticket: "#084 · Click & collect" },
    { name: "Poulet grillé", quantity: 1, ticket: "#085 · Table 04" },
  ],
  Accompagnements: [
    { name: "Frites maison", quantity: 2, ticket: "#084 · Click & collect" },
    { name: "Salade", quantity: 1, ticket: "#085 · Table 04" },
  ],
  Boissons: [
    { name: "Citronnade", quantity: 2, ticket: "#085 · Table 04" },
  ],
};

const serviceFeatures = [
  {
    id: "click-collect",
    name: "Click & collect",
    icon: ShoppingBag,
    description: "Les commandes passent du site à la caisse et à l’écran cuisine. Votre équipe suit les heures de retrait au comptoir.",
  },
  {
    id: "tables",
    name: "Gestion des tables",
    icon: LayoutGrid,
    description: "Votre équipe repère les tables disponibles, les plats à servir et les additions à encaisser sur un même plan de salle.",
  },
  {
    id: "suivi-caisse",
    name: "Contrôle de caisse",
    icon: ShieldCheck,
    description: "Remises, annulations et remboursements sont enregistrés avec l’heure et le nom de la personne. Repérez les écarts et limitez les risques de vol en caisse.",
  },
] as const;

function KitchenPreview() {
  const [selected, setSelected] = useState<KitchenCategory | "Toutes">("Toutes");
  const boardRef = useRef<HTMLDivElement>(null);
  const visibleCategories = selected === "Toutes" ? kitchenCategories : [selected];

  useContentMotion(boardRef, selected, ".kitchen-group");

  return (
    <div className="product-preview">
      <div className="preview-content operations-preview">
        <div className="operations-preview-title">
          <span className="feature-symbol"><ChefHat size={21} aria-hidden="true" /></span>
          <div><h3>Articles à préparer</h3><p>Exemple de commandes sur place et à retirer</p></div>
        </div>
        <div className="category-select kitchen-tabs" role="group" aria-label="Catégories à préparer">
          {(["Toutes", ...kitchenCategories] as const).map((category) => (
            <button key={category} aria-pressed={category === selected} onClick={() => setSelected(category)}>
              {category}
            </button>
          ))}
        </div>
        <div className="kitchen-board" ref={boardRef} aria-live="polite">
          {visibleCategories.map((category) => (
            <div className="kitchen-group" key={category}>
              <h4>{category}</h4>
              <ul>
                {kitchenGroups[category].map(({ name, quantity, ticket }) => (
                  <li key={name}><strong>{quantity} × {name}</strong><span>{ticket}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ServiceSection({ onFeature }: { onFeature: OpenFeature }) {
  return (
    <section className="operations-band service-section" id="service" aria-labelledby="service-title" tabIndex={-1}>
      <div className="container service-content">
        <div className="operations-row service-row" data-scroll-reveal>
          <div className="operations-copy">
            <h2 id="service-title">En cuisine, gardez le fil du rush.</h2>
            <p>Les tickets du comptoir, des tables et du site arrivent sur l’écran cuisine (KDS). Organisez les articles par catégorie, du grill aux boissons, pour que chaque cuisinier voie d’un coup d’œil ce qu’il doit préparer.</p>
          </div>
          <div className="operations-visual"><KitchenPreview /></div>
        </div>
        <div className="service-features" data-scroll-reveal>
          {serviceFeatures.map(({ id, name, description, icon: Icon }) => (
            <article key={id} className="service-feature">
              <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
              <h3><a href="#produits" aria-haspopup="dialog" onClick={(event) => onFeature(id, event)}>{name}</a></h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const salesSteps = [
  { icon: ShoppingBag, label: "Commande en ligne", description: "BlitzPOS suit la commande depuis votre site jusqu’à la caisse." },
  { icon: Check, label: "Achat confirmé en caisse", description: "Votre équipe valide la commande et BlitzPOS enregistre l’achat." },
  { icon: Target, label: "Signal envoyé à Meta Ads", description: "Le module transmet la confirmation de l’achat à Meta." },
  { icon: TrendingUp, label: "Diffusion optimisée pour les ventes", description: "Facebook et Instagram s’appuient sur ces signaux pour ajuster la diffusion de vos annonces." },
];

export function SalesSection({ demoButton }: { demoButton: ReactNode }) {
  return (
    <section className="container sales-section" id="module-ventes" aria-labelledby="sales-title" tabIndex={-1}>
      <div className="operations-row sales-panel" data-scroll-reveal>
        <span className="sales-instagram" aria-hidden="true" />
        <div className="operations-copy sales-copy">
          <h2 id="sales-title">Ne sponsorisez plus au hasard</h2>
          <p>BlitzPOS suit vos commandes en ligne, de votre site jusqu’à leur validation en caisse. Lorsqu’une commande est confirmée, le module transmet un signal d’achat à Meta Ads.</p>
          <p>Les algorithmes publicitaires de Facebook et Instagram utilisent ces achats réels pour diffuser vos annonces auprès de personnes plus susceptibles de commander. L’objectif est de générer plus de ventes avec votre budget publicitaire.</p>
          {demoButton}
        </div>
        <div className="product-preview sales-preview">
          <div className="preview-content operations-preview">
            <h3>Le parcours d’une commande web</h3>
            <ol className="sales-steps">
              {salesSteps.map(({ icon: Icon, label, description }) => (
                <li key={label}>
                  <span className="feature-symbol"><Icon size={19} aria-hidden="true" /></span>
                  <div><strong>{label}</strong><p>{description}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
