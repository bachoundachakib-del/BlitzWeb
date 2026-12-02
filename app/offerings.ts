import {
  BarChart3,
  Bike,
  Building2,
  ChefHat,
  Coffee,
  Croissant,
  Fish,
  Flame,
  Gift,
  Globe2,
  Hamburger,
  LayoutGrid,
  MessageSquareText,
  Package,
  Pizza,
  QrCode,
  ScanLine,
  ShieldCheck,
  ShoppingBag,
  Tablet,
  Target,
  Truck,
  Utensils,
  Wallet,
} from "lucide-react";
import type { MouseEvent } from "react";

const dinarAmount = new Intl.NumberFormat("fr-DZ");

export function formatDA(amount: number) {
  return `${dinarAmount.format(amount)}\u00a0DA`;
}

export const productSectionLinks = [
  { category: "commandes", id: "offres", label: "Galerie des services" },
  { category: "operations", id: "service", label: "Écran cuisine par catégorie" },
  { category: "operations", id: "inventaire", label: "Inventaire au gramme près" },
  { category: "croissance", id: "module-ventes", label: "Module ventes et publicité" },
  { category: "croissance", id: "saas", label: "Technologie BlitzPOS" },
  { category: "croissance", id: "pilotage", label: "Pilotage à distance" },
  { category: "croissance", id: "multi-etablissements", label: "Chaînes de restauration" },
  { category: "croissance", id: "assistance", label: "Assistance 24/7" },
] as const;

export const concepts = [
  {
    id: "coffee-shop",
    name: "Coffee shops",
    image: "/images/activites/cafe.webp",
    icon: Coffee,
    title: "Du premier café au dernier service.",
    description: "Gérez la file au comptoir, préparez les retraits et gardez une vue sur vos produits les plus demandés.",
    features: ["caisse", "click-collect", "analytics"],
  },
  {
    id: "fast-food",
    name: "Fast-foods",
    image: "/images/blitz-cuisine.webp",
    icon: Hamburger,
    title: "Gardez le rythme quand les tickets s’enchaînent.",
    description: "Les commandes du comptoir, du site et de la livraison se retrouvent dans la caisse et s’affichent sur l’écran de cuisine.",
    features: ["kds", "commande-en-ligne", "livraison"],
  },
  {
    id: "chains",
    name: "Chaînes de restaurants",
    image: "/images/cartes/chaines.webp",
    icon: Building2,
    title: "Gardez une vue d’ensemble sur vos restaurants.",
    description: "Comparez le chiffre d’affaires par établissement et suivez la consommation des produits à l’échelle de toute votre chaîne.",
    features: ["analytics", "stocks", "suivi-caisse"],
  },
  {
    id: "patisseries",
    name: "Pâtisseries & salons de thé",
    image: "/images/activites/patisserie.webp",
    icon: Croissant,
    title: "De la vitrine à la table.",
    description: "Suivez ce qu’il reste en vitrine, encaissez les achats à emporter et gérez les commandes des clients installés en salle.",
    features: ["tables", "stocks", "commande-qr"],
  },
  {
    id: "takeaway",
    name: "Vente à emporter",
    image: "/images/service-au-comptoir.webp",
    icon: ShoppingBag,
    title: "Des commandes prêtes à retirer.",
    description: "Regroupez les commandes du comptoir et du site sur un seul écran pour préparer chaque retrait dans le bon ordre.",
    features: ["click-collect", "commande-en-ligne", "kds"],
  },
  {
    id: "food-truck",
    name: "Food trucks",
    image: "/images/activites/food-truck.webp",
    icon: Truck,
    title: "Emportez votre caisse avec vous.",
    description: "Prenez les commandes au comptoir, organisez les retraits et retrouvez les chiffres de chaque service.",
    features: ["caisse", "click-collect", "analytics"],
  },
  {
    id: "pizzeria",
    name: "Pizzerias",
    image: "/images/activites/pizzeria.webp",
    icon: Pizza,
    title: "Du four à la dernière boîte.",
    description: "Regroupez les commandes sur place, les retraits et les livraisons pour organiser la cuisson depuis un même écran.",
    features: ["kds", "click-collect", "livraison"],
  },
  {
    id: "restaurant",
    name: "Restaurants traditionnels",
    image: "/images/activites/restaurant.webp",
    icon: Utensils,
    title: "Gardez la salle et la cuisine en phase.",
    description: "Suivez les tables, transmettez les commandes à la cuisine et retrouvez les additions au même endroit.",
    features: ["tables", "kds", "caisse"],
  },
  {
    id: "sushi",
    name: "Restaurants de sushi",
    image: "/images/activites/sushi.webp",
    icon: Fish,
    title: "Organisez la préparation par catégorie.",
    description: "Regroupez les plateaux et les plats chauds sur l’écran cuisine, tout en suivant vos stocks d’ingrédients.",
    features: ["kds", "stocks", "commande-en-ligne"],
  },
  {
    id: "grillades",
    name: "Grillades",
    image: "/images/activites/grillades.webp",
    icon: Flame,
    title: "Gardez le rythme au grill.",
    description: "Séparez les viandes et les accompagnements à l’écran, suivez les tables et comptabilisez les pertes à la cuisson.",
    features: ["kds", "tables", "stocks"],
  },
  {
    id: "gastronomie",
    name: "Restaurants gastronomiques",
    image: "/images/activites/gastronomie.webp",
    icon: ChefHat,
    title: "Gardez la maîtrise de chaque service.",
    description: "Suivez les tables et les plats en préparation, puis comparez les marges de vos créations après le service.",
    features: ["tables", "kds", "analytics"],
  },
] as const;

export const categories = [
  { id: "commandes", name: "Commandes", icon: ShoppingBag },
  { id: "operations", name: "Salle et cuisine", icon: ChefHat },
  { id: "croissance", name: "Suivi et croissance", icon: BarChart3 },
] as const;

export const features = [
  {
    id: "caisse",
    name: "Caisse restaurant",
    category: "commandes",
    icon: Wallet,
    description: "La caisse réunit les ventes du comptoir, de la salle et du site. En cas de coupure Internet, vous pouvez continuer à saisir vos commandes en caisse en mode hors ligne.",
    example: { label: "Commandes en cours", rows: [["#084 · Smash burger et frites", "À emporter"], ["#085 · Deux cafés et un cookie", "Table 04"], ["#086 · Formule déjeuner", "En ligne"]] },
  },
  {
    id: "commande-en-ligne",
    name: "Commande en ligne",
    category: "commandes",
    icon: Globe2,
    description: "BlitzPOS vous fournit votre propre page de commande directe, sans commission de plateforme. Vos clients commandent depuis votre menu. Votre équipe reçoit la commande en caisse, la confirme par téléphone et la valide. Avec le KDS, le client suit l’avancement en temps réel.",
    example: { label: "Commandes du site", rows: [["#086 · Formule déjeuner", "À confirmer"], ["#082 · Burger végétarien", "En préparation"], ["#079 · Menu du jour", "Prête"]] },
  },
  {
    id: "click-collect",
    name: "Click & collect",
    category: "commandes",
    icon: ShoppingBag,
    description: "Vos clients commandent en ligne et récupèrent leur repas au comptoir. Votre équipe voit en caisse les heures de retrait et l’état de chaque commande.",
    example: { label: "Retraits au comptoir", rows: [["#084 · Retrait à 12 h 40", "En préparation"], ["#081 · Retrait à 12 h 30", "Prête"], ["#076 · Retrait à 12 h 15", "Retirée"]] },
  },
  {
    id: "livraison",
    name: "Gestion de la livraison",
    category: "commandes",
    icon: Bike,
    description: "Retrouvez vos commandes à livrer et suivez leur état, de la préparation au départ pour la livraison.",
    example: { label: "Livraisons du service", rows: [["#090 · Menu du jour", "En préparation"], ["#088 · Deux smash burgers", "À récupérer"], ["#083 · Salade et citronnade", "En livraison"]] },
  },
  {
    id: "commande-qr",
    name: "Commande par QR code",
    category: "commandes",
    icon: QrCode,
    description: "Donnez accès à votre menu depuis le téléphone de vos clients. Leurs commandes arrivent en caisse avec le numéro de table.",
    example: { label: "Commandes à table", rows: [["#091 · Table 03", "Nouvelle"], ["#087 · Table 07", "En cuisine"], ["#080 · Table 02", "Servie"]] },
  },
  {
    id: "remote-order",
    name: "Remote order",
    category: "commandes",
    icon: Tablet,
    description: "Votre équipe saisit la commande d’une table sur la tablette murale de la salle, puis l’envoie en cuisine depuis le même écran.",
    example: { label: "Commandes saisies en salle", rows: [["Table 06 · Commande saisie", "À envoyer"], ["Table 03 · Commande envoyée", "En cuisine"]] },
  },
  {
    id: "tables",
    name: "Gestion des tables",
    category: "operations",
    icon: LayoutGrid,
    description: "Repérez les tables libres ou occupées sur votre plan de salle. Suivez les plats à servir et les additions à encaisser pour coordonner votre équipe.",
    example: { label: "Plan de salle", rows: [["Table 03 · 2 couverts", "À servir"], ["Table 07 · 4 couverts", "Addition"], ["Table 09 · 2 couverts", "Disponible"]] },
  },
  {
    id: "kds",
    name: "Écran cuisine (KDS)",
    category: "operations",
    icon: ChefHat,
    description: "Regroupez les commandes sur un écran cuisine, organisez les articles par catégorie et suivez leur préparation pendant le rush.",
    example: { label: "Tickets cuisine", rows: [["#084 · Smash burger", "Grill"], ["#084 · Frites maison", "Accompagnements"], ["#085 · Citronnade", "Boissons"]] },
  },
  {
    id: "stocks",
    name: "Gestion des stocks",
    category: "operations",
    icon: Package,
    description: "Suivez vos ingrédients au gramme près, enregistrez les poids avant et après cuisson et repérez les écarts de stock.",
    example: { label: "Inventaire", rows: [["Pains briochés", "18 unités"], ["Café en grains", "6 kg"], ["Pommes de terre", "À réapprovisionner"]] },
  },
  {
    id: "suivi-caisse",
    name: "Suivi et contrôle de caisse",
    category: "operations",
    icon: ShieldCheck,
    description: "Identifiez qui a effectué une remise, une annulation ou un remboursement, et à quelle heure. Le journal de caisse vous aide à repérer les opérations inhabituelles et à vérifier les écarts.",
    example: { label: "Journal de caisse", rows: [["13 h 04 · Remise", "Camille"], ["12 h 51 · Annulation", "Nora"], ["12 h 18 · Remboursement", "Sami"]] },
  },
  {
    id: "avis-qr",
    name: "Avis clients par QR code",
    category: "croissance",
    icon: MessageSquareText,
    description: "Imprimez un QR code sur le ticket. Le client le scanne après son repas et partage directement son avis sur l’accueil, le service et les plats.",
    example: { label: "Derniers retours", rows: [["Accueil et service", "5 / 5"], ["Temps d’attente", "3 / 5"], ["Qualité du repas", "5 / 5"]] },
  },
  {
    id: "optimisation",
    name: "Optimisation des campagnes",
    category: "croissance",
    icon: Target,
    description: "Sponsorisez la page de commande fournie par BlitzPOS. Quand votre équipe confirme une commande en caisse, le module transmet un événement d’achat à Meta Ads si le compte est connecté. Vos campagnes Facebook et Instagram peuvent alors viser les achats confirmés.",
    example: { label: "Signaux de conversion Meta Ads", rows: [["Commande reçue via votre page BlitzPOS", "Reçue"], ["Commande confirmée en caisse", "Validée"], ["Événement d’achat transmis à Meta Ads", "Conversion"]] },
  },
  {
    id: "fidelite",
    name: "Système de fidélité",
    category: "croissance",
    icon: Gift,
    description: "Proposez des avantages aux clients réguliers. Retrouvez leurs visites et les avantages disponibles dans votre espace BlitzPOS.",
    example: { label: "Programme de fidélité", rows: [["Passages enregistrés", "4 visites"], ["Avantage fidélité", "Disponible"]] },
  },
  {
    id: "analytics",
    name: "Analyse des ventes et des marges",
    category: "croissance",
    icon: BarChart3,
    description: "Repérez vos services les plus chargés et comparez la marge de vos plats pour savoir lesquels vous rapportent le plus et lesquels vous coûtent de l’argent.",
    example: { label: "Performance du menu", rows: [["Smash burger", `Marge + ${formatDA(320)}`], ["Citronnade maison", `Marge + ${formatDA(180)}`], ["Formule du midi", `Marge − ${formatDA(70)}`]] },
  },
] as const;

export const demoViews = [
  { id: "caisse", name: "Commandes", icon: ScanLine },
  { id: "kds", name: "Cuisine", icon: ChefHat },
  { id: "analytics", name: "Analytics", icon: BarChart3 },
] as const;

export type FeatureId = (typeof features)[number]["id"];
export type ConceptId = (typeof concepts)[number]["id"];
export type OpenFeature = (id: FeatureId, event: MouseEvent<HTMLAnchorElement>) => void;
export type SitePage = "home" | "tarifs" | "materiel" | "chaines";

export const chainsHref = "/chaines/";

export function homeHref(page: SitePage, section: string) {
  return page === "home" ? `#${section}` : `/#${section}`;
}

export function conceptHref(page: SitePage, id: ConceptId) {
  return page === "home" ? "#restaurants" : `/?concept=${id}#restaurants`;
}
