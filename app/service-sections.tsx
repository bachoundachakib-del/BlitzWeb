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

const orderJourneys = [
  {
    title: "Par messages et appels",
    steps: [
      "Le client découvre votre restaurant sur Instagram ou Facebook.",
      "Il cherche le menu dans vos stories, puis vous écrit pour savoir si vous servez des pizzas et à quel prix.",
      "En plein service, le message peut passer inaperçu. Le client finit par appeler pour commander.",
      "Votre équipe ressaisit la commande. Une option mal comprise peut créer une erreur à la remise du repas.",
    ],
  },
  {
    title: "Avec votre page BlitzPOS",
    steps: [
      "Le client clique sur le lien de commande dans votre publicité ou sur votre profil.",
      "Il voit le menu, les prix et les options, puis passe sa commande.",
      "La commande arrive directement sur votre caisse, dans le restaurant.",
      "Votre caissier ou votre serveur appelle le client pour confirmer, puis valide la commande en caisse.",
    ],
  },
] as const;

export function OnlineOrderingSection() {
  return (
    <section className="operations-band" id="commande-en-ligne" aria-labelledby="online-ordering-title">
      <div className="container service-content" data-scroll-reveal>
        <div className="operations-copy ordering-copy">
          <h2 id="online-ordering-title">Du clic à la commande.</h2>
          <p>Dirigez vos publicités vers la page de commande que BlitzPOS vous fournit. Vos clients retrouvent votre menu et passent commande au même endroit. Vous gardez votre propre canal de vente, sans commission de plateforme sur les commandes directes, et pouvez réinvestir cette économie dans vos campagnes.</p>
        </div>
        <div className="ordering-journeys">
          {orderJourneys.map(({ title, steps }) => (
            <article className="product-preview ordering-journey" key={title}>
              <h3>{title}</h3>
              <ol>
                {steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </article>
          ))}
        </div>
        <div className="ordering-notes">
          <p>En plein rush, un message oublié, un appel manqué et une commande mal comprise peuvent vous coûter trois ventes.</p>
          <p><strong>Le client sait quand sa commande est prête.</strong> Avec l’<a className="text-link" href="#service">écran cuisine (KDS)</a>, il suit son statut en temps réel sur sa page, à mesure que votre équipe la fait passer d’« En préparation » à « Prête ».</p>
        </div>
      </div>
    </section>
  );
}

const salesSteps = [
  { icon: ShoppingBag, label: "La publicité mène à votre menu", description: "Le client commande sur la page fournie par BlitzPOS. La commande arrive dans votre caisse." },
  { icon: Check, label: "Votre équipe confirme la commande", description: "Le caissier ou le serveur vérifie la commande avec le client, puis la valide en caisse." },
  { icon: Target, label: "BlitzPOS signale l’achat à Meta Ads", description: "Une fois Meta Ads connecté, BlitzPOS transmet l’achat confirmé et les données client autorisées qui aident Meta à le rapprocher d’une publicité." },
  { icon: TrendingUp, label: "Meta optimise la diffusion pour les achats", description: "Avec l’objectif Ventes, Meta utilise les achats confirmés pour diffuser vos annonces Facebook et Instagram auprès de personnes plus susceptibles de commander." },
];

export function SalesSection({ demoButton }: { demoButton: ReactNode }) {
  return (
    <section className="container sales-section" id="module-ventes" aria-labelledby="sales-title" tabIndex={-1}>
      <div className="operations-row sales-panel" data-scroll-reveal>
        <span className="sales-instagram" aria-hidden="true" />
        <div className="operations-copy sales-copy">
          <h2 id="sales-title">Ne sponsorisez plus au hasard</h2>
          <p>La zone géographique et les centres d’intérêt définissent votre audience. Si votre campagne vise l’engagement, Meta cherche des personnes susceptibles d’aimer votre page ou d’interagir avec elle. Pour générer des commandes, donnez à Meta un signal d’achat réel.</p>
          <p>Sponsorisez la page de commande fournie par BlitzPOS. Quand votre équipe valide une commande en caisse, le module transmet un événement d’achat à Meta Ads. Vous donnez ainsi à Facebook et Instagram un signal concret pour orienter chaque dinar investi vers l’acquisition de clients.</p>
          {demoButton}
        </div>
        <div className="product-preview sales-preview">
          <div className="preview-content operations-preview">
            <h3>De la publicité à l’achat confirmé</h3>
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
