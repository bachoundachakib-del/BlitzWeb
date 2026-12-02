"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight, Building2, Check, ChefHat, Download, Mail, Minus, Plus, Target, Wallet } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BlitzMark } from "./brand";
import { SiteFrame } from "./landing-page";
import { formatDA } from "./offerings";
import "./commerce.css";

const plans = [
  {
    id: "comptoir",
    name: "Comptoir",
    icon: Wallet,
    monthlyPrice: null,
    description: "Pour les coffee shops, snacks et restaurants à emporter.",
    modules: ["Caisse avec mode hors ligne", "Click & collect", "Suivi des retraits"],
  },
  {
    id: "salle",
    name: "Salle & cuisine",
    icon: ChefHat,
    monthlyPrice: null,
    description: "Pour coordonner les commandes de la salle à la cuisine.",
    modules: ["Gestion des tables", "Commande par QR code et Remote Order", "Écran cuisine (KDS)", "Inventaire au gramme près"],
  },
  {
    id: "croissance",
    name: "Croissance",
    icon: Target,
    monthlyPrice: null,
    description: "Pour développer vos commandes en ligne et suivre vos campagnes.",
    modules: ["Commande en ligne", "Optimisation Facebook Ads et Instagram Ads", "Avis clients par QR code", "Analyse des ventes et des marges"],
  },
  {
    id: "reseau",
    name: "Réseau",
    icon: Building2,
    monthlyPrice: null,
    description: "Pour piloter plusieurs restaurants et comparer leurs résultats.",
    modules: ["Tableau de bord multi-établissements", "Chiffre d’affaires consolidé", "Consommation par produit et par site", "Suivi à distance"],
  },
] as const;

const hardware = [
  {
    id: "caisse",
    name: "Caisse tactile",
    unitPrice: null,
    image: "/images/cartes/caisse.webp",
    position: "50% 42%",
    alt: "Caisse tactile sur pied, installée sur un comptoir.",
    description: "Prenez les commandes, suivez les retraits et encaissez au comptoir.",
  },
  {
    id: "tablette",
    name: "Tablette de salle",
    unitPrice: null,
    image: "/images/blitz-remote-order.webp",
    position: "69% center",
    alt: "Serveur devant une tablette de commande fixée au mur de la salle.",
    description: "Saisissez les commandes à table et transmettez-les à la cuisine.",
  },
  {
    id: "ecran",
    name: "Écran cuisine (KDS)",
    unitPrice: null,
    image: "/images/cartes/kds.webp",
    position: "50% 41%",
    alt: "Écran mural qui affiche les tickets de préparation en cuisine.",
    description: "Affichez les tickets du service et organisez la préparation par catégorie.",
  },
  {
    id: "imprimante",
    name: "Imprimante de caisse",
    unitPrice: null,
    image: "/images/blitz-imprimante.webp",
    position: "50% 53%",
    alt: "Imprimante thermique de caisse avec un ticket blanc sur un comptoir.",
    description: "Imprimez les tickets de caisse à remettre aux clients au comptoir.",
  },
  {
    id: "borne",
    name: "Borne de commande",
    unitPrice: null,
    image: "/images/blitz-borne.webp",
    position: "50% 10%",
    alt: "Borne tactile en libre-service affichant le menu d’un restaurant.",
    description: "Laissez vos clients consulter le menu et composer leur commande en libre-service.",
  },
  {
    id: "pointeuse",
    name: "Pointeuse du personnel",
    unitPrice: null,
    image: "/images/blitz-pointeuse.webp",
    position: "50% center",
    alt: "Pointeuse fixée au mur près de la porte de service.",
    description: "Enregistrez les arrivées et les départs pour suivre les heures de votre équipe.",
  },
] as const;

type PlanId = (typeof plans)[number]["id"];
type HardwareId = (typeof hardware)[number]["id"];
type Quote = { planId: PlanId | null; quantities: Partial<Record<HardwareId, number>> };
type CommerceRoute = "tarifs" | "materiel";

const emptyQuote: Quote = { planId: null, quantities: {} };
const quoteStorageKey = "blitzpos-devis-v1";
const contactEmail = process.env.NEXT_PUBLIC_BLITZPOS_CONTACT_EMAIL?.trim();

function readQuote(value: string | null): Quote {
  try {
    if (!value) return emptyQuote;
    const saved = JSON.parse(value) as { planId?: unknown; quantities?: Partial<Record<HardwareId, unknown>> };
    const quantities: Quote["quantities"] = {};
    for (const item of hardware) {
      const quantity = saved.quantities?.[item.id];
      if (typeof quantity === "number" && Number.isSafeInteger(quantity) && quantity > 0) {
        quantities[item.id] = quantity;
      }
    }
    return { planId: plans.find((plan) => plan.id === saved.planId)?.id ?? null, quantities };
  } catch {
    return emptyQuote;
  }
}

function monthlyPrice(price: number | null) {
  return price === null ? "Sur devis" : `${formatDA(price)} / mois`;
}

function equipmentPrice(price: number | null) {
  return price === null ? "Sur devis" : formatDA(price);
}

export function CommercePage({ page }: { page: CommerceRoute }) {
  const [quote, setQuote] = useState<Quote>(emptyQuote);
  const [announcement, setAnnouncement] = useState("");
  const quoteRef = useRef(quote);
  const isPricing = page === "tarifs";
  const selectedPlan = plans.find(({ id }) => id === quote.planId);
  const selectedHardware = hardware.filter(({ id }) => (quote.quantities[id] ?? 0) > 0);
  const hasSelection = Boolean(selectedPlan || selectedHardware.length);
  const summary = [
    "Demande de devis BlitzPOS",
    ...(selectedPlan ? [`Abonnement mensuel · ${selectedPlan.name} · ${monthlyPrice(selectedPlan.monthlyPrice)}`] : []),
    ...selectedHardware.map((item) => `${quote.quantities[item.id]} × ${item.name} · ${equipmentPrice(item.unitPrice)}`),
    "",
    "Montants en dinars algériens (DA).",
  ].join("\n");

  useEffect(() => {
    function restore(value: string | null) {
      const next = readQuote(value);
      quoteRef.current = next;
      setQuote(next);
    }

    try {
      restore(window.localStorage.getItem(quoteStorageKey));
    } catch {
      // Keep the current selection available in memory when browser storage is unavailable.
    }

    function syncTabs(event: StorageEvent) {
      if (event.key === quoteStorageKey) restore(event.newValue);
    }

    window.addEventListener("storage", syncTabs);
    return () => window.removeEventListener("storage", syncTabs);
  }, []);

  function saveQuote(next: Quote) {
    quoteRef.current = next;
    setQuote(next);
    try {
      window.localStorage.setItem(quoteStorageKey, JSON.stringify(next));
    } catch {
      // The download remains available for the current visit.
    }
  }

  function choosePlan(id: PlanId | null) {
    saveQuote({ ...quoteRef.current, planId: id });
    setAnnouncement(id ? `Formule ${plans.find((plan) => plan.id === id)?.name} sélectionnée.` : "Formule retirée de la demande.");
  }

  function changeQuantity(id: HardwareId, step: 1 | -1) {
    const current = quoteRef.current;
    const quantity = Math.max(0, (current.quantities[id] ?? 0) + step);
    if (!Number.isSafeInteger(quantity)) return;
    const quantities = { ...current.quantities };
    if (quantity) quantities[id] = quantity;
    else delete quantities[id];
    saveQuote({ ...current, quantities });
    const item = hardware.find((entry) => entry.id === id);
    setAnnouncement(quantity ? `${quantity} × ${item?.name} dans votre demande.` : `${item?.name} retiré de la demande.`);
  }

  return (
    <SiteFrame page={page}>
      {() => (
        <div className="commerce-page">
          {isPricing ? (
            <>
              <header className="container commerce-pricing-hero">
                <span className="saas-heading-mark" aria-hidden="true"><BlitzMark /></span>
                <h1>Une formule pour chaque service.</h1>
                <p>Comparez quatre abonnements mensuels BlitzPOS, du premier comptoir à votre réseau de restaurants. Les tarifs sont établis en dinars algériens (DA).</p>
              </header>
              <section className="container commerce-list" aria-label="Formules mensuelles">
                <ul className="commerce-plan-grid">
                  {plans.map(({ id, name, icon: Icon, description, monthlyPrice: price, modules }) => (
                    <li key={id} className="commerce-plan" data-selected={quote.planId === id}>
                      <div className="commerce-plan-heading">
                        <span className="commerce-plan-icon"><Icon size={22} strokeWidth={1.7} aria-hidden="true" /></span>
                        <h2>{name}</h2>
                      </div>
                      <p>{description}</p>
                      <div className="commerce-price">
                        <strong>{monthlyPrice(price)}</strong><span>Abonnement mensuel</span>
                      </div>
                      <ul className="commerce-module-list">
                        {modules.map((module) => (
                          <li key={module}><Check size={17} strokeWidth={2} aria-hidden="true" />{module}</li>
                        ))}
                      </ul>
                      <button type="button" className="button button-brand" aria-pressed={quote.planId === id} aria-label={quote.planId === id ? `Formule ${name} sélectionnée` : `Choisir la formule ${name}`} onClick={() => choosePlan(id)}>
                        {quote.planId === id ? "Sélectionnée" : "Choisir la formule"}
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            </>
          ) : (
            <>
              <header className="container commerce-hardware-hero">
                <div className="commerce-hardware-hero-copy">
                  <h1>Équipez votre restaurant.</h1>
                  <p>De la caisse du comptoir à l’écran cuisine, choisissez le matériel qui convient à votre service.</p>
                  <a className="button button-brand" href="#equipements">Voir le matériel <ArrowDown size={18} aria-hidden="true" /></a>
                </div>
                <div className="commerce-hardware-hero-image">
                  <Image src="/images/service-au-comptoir.webp" alt="" fill preload sizes="(max-width: 760px) 93vw, 650px" />
                </div>
              </header>
              <section className="container commerce-list" id="equipements" aria-labelledby="hardware-title">
                <div className="commerce-list-heading">
                  <h2 id="hardware-title">Matériel BlitzPOS</h2>
                  <a className="text-link" href="#devis">Voir ma sélection</a>
                </div>
                <ul className="commerce-hardware-grid">
                  {hardware.map(({ id, name, image, position, alt, description, unitPrice }) => (
                    <li key={id} className="commerce-product">
                      <div className="commerce-product-image">
                        <Image src={image} alt={alt} fill sizes="(max-width: 620px) 90vw, (max-width: 950px) 45vw, 400px" style={{ objectPosition: position }} />
                      </div>
                      <div className="commerce-product-copy">
                        <h3>{name}</h3>
                        <p>{description}</p>
                        <div className="commerce-product-actions">
                          <strong>{equipmentPrice(unitPrice)}</strong>
                          <button type="button" className="button button-brand" aria-label={`Ajouter « ${name} » à la demande`} onClick={() => changeQuantity(id, 1)}>
                            <Plus size={17} aria-hidden="true" /> Ajouter
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="commerce-catalog-note">Visuels illustratifs. Le modèle et le prix en DA sont précisés dans le devis.</p>
              </section>
            </>
          )}
          <section className="container commerce-quote" id="devis" aria-labelledby="quote-title">
            <div>
              <h2 id="quote-title">Votre demande de devis.</h2>
              <p>Réunissez une formule et le matériel dont votre établissement a besoin dans un récapitulatif.</p>
              <a className="text-link commerce-crosslink" href={isPricing ? "/materiel/" : "/tarifs/"}>
                {isPricing ? "Voir le matériel" : "Comparer les formules"} <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="commerce-quote-selection">
              {hasSelection ? (
                <>
                  <ul className="commerce-quote-lines" aria-label="Articles sélectionnés">
                    {selectedPlan && (
                      <li>
                        <div><strong>{selectedPlan.name}</strong><small>Abonnement mensuel · {monthlyPrice(selectedPlan.monthlyPrice)}</small></div>
                        <button type="button" className="text-link commerce-remove-plan" onClick={() => choosePlan(null)}>Retirer</button>
                      </li>
                    )}
                    {selectedHardware.map((item) => (
                      <li key={item.id}>
                        <div><strong>{item.name}</strong><small>{equipmentPrice(item.unitPrice)}</small></div>
                        <div className="commerce-quantity">
                          <button type="button" className="icon-button" aria-label={`Diminuer la quantité de ${item.name}`} onClick={() => changeQuantity(item.id, -1)}><Minus size={16} aria-hidden="true" /></button>
                          <span>{quote.quantities[item.id]}</span>
                          <button type="button" className="icon-button" aria-label={`Augmenter la quantité de ${item.name}`} onClick={() => changeQuantity(item.id, 1)}><Plus size={16} aria-hidden="true" /></button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="commerce-quote-actions">
                    {contactEmail && (
                      <a className="button button-brand" href={`mailto:${contactEmail}?subject=${encodeURIComponent("Demande de devis BlitzPOS")}&body=${encodeURIComponent(summary)}`}>
                        <Mail size={18} aria-hidden="true" /> Préparer l’e-mail
                      </a>
                    )}
                    <a className={`button ${contactEmail ? "login-button" : "button-brand"}`} href={`data:text/plain;charset=utf-8,${encodeURIComponent(summary)}`} download="demande-devis-blitzpos.txt">
                      <Download size={18} aria-hidden="true" /> Télécharger le récapitulatif
                    </a>
                  </div>
                </>
              ) : (
                <p className="commerce-quote-empty">{isPricing ? "Choisissez une formule pour commencer votre demande." : "Ajoutez un équipement pour commencer votre demande."}</p>
              )}
            </div>
          </section>
          <p className="commerce-announcement" role="status">{announcement}</p>
        </div>
      )}
    </SiteFrame>
  );
}
