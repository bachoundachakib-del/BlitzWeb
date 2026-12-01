import {
  BarChart3,
  Bike,
  Building2,
  ChefHat,
  Coffee,
  Croissant,
  Globe2,
  Hamburger,
  LayoutGrid,
  MessageSquareText,
  Package,
  QrCode,
  ScanLine,
  ShieldCheck,
  ShoppingBag,
  Target,
  Truck,
  Wallet,
} from "lucide-react";

const dinarAmount = new Intl.NumberFormat("fr-DZ");

export function formatDA(amount: number) {
  return `${dinarAmount.format(amount)}\u00a0DA`;
}

export const productSectionLinks = [
  { category: "commandes", id: "offres", label: "Galerie des services" },
  { category: "operations", id: "service", label: "Écran cuisine par catégorie" },
  { category: "operations", id: "inventaire", label: "Inventaire au gramme près" },
  { category: "croissance", id: "module-ventes", label: "Module ventes et publicité" },
  { category: "croissance", id: "pilotage", label: "Pilotage à distance" },
  { category: "croissance", id: "multi-etablissements", label: "Suivi multi-établissements" },
] as const;

export const concepts = [
  {
    id: "coffee-shop",
    name: "Coffee shops",
    icon: Coffee,
    title: "Du premier café au dernier service.",
    description: "Gérez la file au comptoir, préparez les retraits et gardez une vue sur vos produits les plus demandés.",
    features: ["caisse", "click-collect", "analytics"],
  },
  {
    id: "fast-food",
    name: "Fast-foods",
    icon: Hamburger,
    title: "Gardez le rythme quand les tickets s’enchaînent.",
    description: "Les commandes du comptoir, du site et de la livraison se retrouvent dans la caisse et s’affichent sur l’écran de cuisine.",
    features: ["kds", "commande-en-ligne", "livraison"],
  },
  {
    id: "chains",
    name: "Chaînes de restaurants",
    icon: Building2,
    title: "Gardez une vue d’ensemble sur vos restaurants.",
    description: "Comparez le chiffre d’affaires par établissement et suivez la consommation des produits à l’échelle de toute votre chaîne.",
    features: ["analytics", "stocks", "suivi-caisse"],
  },
  {
    id: "patisseries",
    name: "Pâtisseries & salons de thé",
    icon: Croissant,
    title: "De la vitrine à la table.",
    description: "Suivez ce qu’il reste en vitrine, encaissez les achats à emporter et gérez les commandes des clients installés en salle.",
    features: ["tables", "stocks", "commande-qr"],
  },
  {
    id: "takeaway",
    name: "Vente à emporter",
    icon: ShoppingBag,
    title: "Des commandes prêtes à retirer.",
    description: "Regroupez les commandes du comptoir et du site sur un seul écran pour préparer chaque retrait dans le bon ordre.",
    features: ["click-collect", "commande-en-ligne", "kds"],
  },
  {
    id: "food-truck",
    name: "Food trucks",
    icon: Truck,
    title: "Emportez votre caisse avec vous.",
    description: "Prenez les commandes au comptoir, organisez les retraits et retrouvez les chiffres de chaque service.",
    features: ["caisse", "click-collect", "analytics"],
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
    description: "Proposez votre menu sur le web. Chaque commande passée en ligne arrive directement dans la caisse.",
    example: { label: "Commandes du site", rows: [["#086 · Formule déjeuner", "À valider"], ["#082 · Burger végétarien", "Validée"], ["#079 · Menu du jour", "Terminée"]] },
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
    description: "Invitez vos clients à partager leur expérience sur place via un QR code et retrouvez leurs retours au même endroit.",
    example: { label: "Derniers retours", rows: [["Accueil et service", "5 / 5"], ["Temps d’attente", "3 / 5"], ["Qualité du repas", "5 / 5"]] },
  },
  {
    id: "optimisation",
    name: "Optimisation des campagnes",
    category: "croissance",
    icon: Target,
    description: "BlitzPOS suit vos commandes en ligne jusqu’à leur validation en caisse. Vos campagnes peuvent utiliser ces achats confirmés pour optimiser leur diffusion auprès de personnes plus susceptibles de commander.",
    example: { label: "Signaux de conversion", rows: [["Commande reçue via votre site", "Reçue"], ["Commande confirmée en caisse", "Validée"], ["Achat utilisable pour vos campagnes", "Conversion"]] },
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
export type CategoryId = (typeof categories)[number]["id"];
