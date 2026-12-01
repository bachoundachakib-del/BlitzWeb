"use client";

import Image from "next/image";
import {
  Check,
  ChevronDown,
  Menu,
  Play,
  ShoppingBag,
  Target,
  Utensils,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { animateDialogEntrance, useContentMotion, useDropdownMotion, useLandingMotion } from "./motion";
import { OperationsSections } from "./operations-sections";
import { PreviewHeader } from "./preview-header";
import { SalesSection, ServiceSection } from "./service-sections";
import {
  categories,
  concepts,
  demoViews,
  features,
  productSectionLinks,
  type CategoryId,
  type ConceptId,
  type FeatureId,
} from "./offerings";

type Feature = (typeof features)[number];
type NavMenu = "restaurants" | "produits";
type DemoView = (typeof demoViews)[number]["id"];

const demoActions = {
  caisse: [
    ["Valider la commande", "kds", 1],
    ["Afficher en cuisine", "kds", 1],
    ["Afficher en cuisine", "kds", 2],
  ],
  kds: [
    ["Revenir aux commandes", "caisse", 0],
    ["Marquer comme prête", "kds", 2],
    ["Voir les analytics", "analytics", 2],
  ],
  analytics: [
    ["Revenir aux commandes", "caisse", 0],
    ["Rejouer la démo", "caisse", 0],
    ["Rejouer la démo", "caisse", 0],
  ],
} as const;

function getFeature(id: FeatureId) {
  return features.find((feature) => feature.id === id) ?? features[0];
}

function Brand() {
  return (
    <a className="brand" href="#accueil" aria-label="BlitzPOS, accueil">
      <span className="brand-mark"><Zap size={19} strokeWidth={2.7} fill="currentColor" aria-hidden="true" /></span>
      <span>blitz<span className="brand-pos">pos</span><span className="brand-period">.</span></span>
    </a>
  );
}

function DemoButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="button button-brand" onClick={onClick}>
      <span className="play-icon"><Play size={12} fill="currentColor" aria-hidden="true" /></span>
      Voir la démo
    </button>
  );
}

function SiteHeader({
  onConcept,
  onFeature,
  onDemo,
}: {
  onConcept: (id: ConceptId) => void;
  onFeature: (id: FeatureId) => void;
  onDemo: () => void;
}) {
  const [menu, setMenu] = useState<NavMenu | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const restaurantsMenuRef = useRef<HTMLDivElement>(null);
  const productsMenuRef = useRef<HTMLDivElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const menuTriggers = useRef<Partial<Record<NavMenu, HTMLButtonElement | null>>>({});

  useDropdownMotion(restaurantsMenuRef, menu === "restaurants");
  useDropdownMotion(productsMenuRef, menu === "produits");
  useContentMotion(navRef, mobileOpen, ".nav-link, .mobile-demo");

  function closeNavigation() {
    setMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!menu && !mobileOpen) return;

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenu(null);
        setMobileOpen(false);
      }
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (menu) {
        setMenu(null);
        menuTriggers.current[menu]?.focus();
      } else {
        setMobileOpen(false);
        mobileTrigger.current?.focus();
      }
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [menu, mobileOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="container header-inner">
        <Brand />
        <button
          className="mobile-toggle icon-button"
          type="button"
          ref={mobileTrigger}
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileOpen}
          aria-controls="main-navigation"
          onClick={() => mobileOpen ? closeNavigation() : setMobileOpen(true)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav
          ref={navRef}
          className={mobileOpen ? "main-navigation is-open" : "main-navigation"}
          id="main-navigation"
          aria-label="Navigation principale"
          onBlur={(event) => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenu(null);
          }}
        >
          <div className="nav-group">
            <button
              className="nav-link"
              ref={(node) => { menuTriggers.current.restaurants = node; }}
              aria-expanded={menu === "restaurants"}
              aria-controls="restaurants-menu"
              onClick={() => setMenu(menu === "restaurants" ? null : "restaurants")}
            >
              Restaurants <ChevronDown size={14} aria-hidden="true" />
            </button>
            <div
              className="mega-menu"
              id="restaurants-menu"
              ref={restaurantsMenuRef}
              data-open={menu === "restaurants"}
              inert={menu !== "restaurants"}
            >
              <div className="mega-intro">
                <span className="mega-icon"><Utensils size={22} /></span>
                <strong>BlitzPOS pour la restauration</strong>
                <a href="#restaurants" onClick={closeNavigation}>Découvrir les types de restaurants</a>
              </div>
              <div className="mega-concepts">
                {concepts.map(({ id, name, icon: Icon }) => (
                  <a key={id} href="#restaurants" onClick={() => { onConcept(id); closeNavigation(); }}>
                    <Icon size={18} aria-hidden="true" />
                    {name}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="nav-group">
            <button
              className="nav-link"
              ref={(node) => { menuTriggers.current.produits = node; }}
              aria-expanded={menu === "produits"}
              aria-controls="produits-menu"
              onClick={() => setMenu(menu === "produits" ? null : "produits")}
            >
              Produits <ChevronDown size={14} aria-hidden="true" />
            </button>
            <div
              className="mega-menu mega-products"
              id="produits-menu"
              ref={productsMenuRef}
              data-open={menu === "produits"}
              inert={menu !== "produits"}
            >
              {categories.map(({ id, name }) => (
                <div className="mega-column" key={id}>
                  <strong>{name}</strong>
                  {features.filter((feature) => feature.category === id).map((feature) => (
                    <a key={feature.id} href="#produits" onClick={() => { onFeature(feature.id); closeNavigation(); }}>
                      {feature.name}
                    </a>
                  ))}
                  {productSectionLinks.filter((link) => link.category === id).map((link) => (
                    <a key={link.id} href={`#${link.id}`} onClick={closeNavigation}>{link.label}</a>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <a className="nav-link" href="#tarifs" onClick={closeNavigation}>Tarifs</a>
          <div className="mobile-demo">
            <DemoButton
              onClick={() => {
                mobileTrigger.current?.focus();
                closeNavigation();
                onDemo();
              }}
            />
          </div>
        </nav>
        <div className="header-demo"><DemoButton onClick={onDemo} /></div>
      </div>
    </header>
  );
}

function Hero({ onDemo }: { onDemo: () => void }) {
  return (
    <section className="container hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow"><Zap size={16} fill="currentColor" aria-hidden="true" /> LA CAISSE DES RESTAURATEURS</p>
        <h1 id="hero-title">La caisse qui<br /> tient <span className="hero-highlight">le rush.</span></h1>
        <p className="hero-description">
          Gardez le rythme en salle et en cuisine. BlitzPOS réunit les commandes sur place, à emporter et en ligne, jusqu’à l’encaissement.
        </p>
        <div className="hero-actions">
          <DemoButton onClick={onDemo} />
          <a className="text-link" href="#produits">Explorer les produits</a>
        </div>
      </div>
      <div className="hero-media">
        <div className="hero-photo">
          <Image
            src="/images/service-au-comptoir.webp"
            alt="Une restauratrice prépare une commande à emporter près d’une caisse tactile."
            fill
            preload
            sizes="(max-width: 760px) 92vw, (max-width: 1200px) 51vw, 650px"
          />
        </div>
        <div className="order-toast" aria-hidden="true">
          <span className="order-icon"><ShoppingBag size={21} /></span>
          <span className="order-copy"><strong>Nouvelle commande</strong><small>Click &amp; collect · #084</small></span>
          <span className="order-check"><Check size={16} strokeWidth={2.8} /></span>
        </div>
      </div>
    </section>
  );
}

function Concepts({
  selected,
  onConcept,
  onFeature,
}: {
  selected: ConceptId;
  onConcept: (id: ConceptId) => void;
  onFeature: (id: FeatureId) => void;
}) {
  const concept = concepts.find(({ id }) => id === selected) ?? concepts[0];
  const ConceptIcon = concept.icon;
  const detailRef = useRef<HTMLDivElement>(null);

  useContentMotion(detailRef, selected, ".concept-symbol, .concept-copy, .concept-links");

  return (
    <section className="concept-section" id="restaurants" aria-labelledby="concepts-title" tabIndex={-1}>
      <div className="container">
        <h2 className="eyebrow concepts-title" id="concepts-title">À CHAQUE RESTAURANT SON SERVICE</h2>
        <div className="concept-select" aria-label="Types de restaurants" role="group">
          {concepts.map(({ id, name, icon: Icon }) => (
            <button key={id} aria-pressed={selected === id} onClick={() => onConcept(id)}>
              <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
              <span>{name}</span>
            </button>
          ))}
        </div>
        <div className="concept-detail" ref={detailRef} aria-live="polite">
          <div className="concept-symbol"><ConceptIcon size={39} strokeWidth={1.55} aria-hidden="true" /></div>
          <div className="concept-copy">
            <h3>{concept.title}</h3>
            <p>{concept.description}</p>
          </div>
          <div className="concept-links">
            {concept.features.map((id) => (
              <a key={id} href="#produits" onClick={() => onFeature(id)}>{getFeature(id).name}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturePreview({ feature }: { feature: Feature }) {
  const Icon = feature.icon;
  return (
    <div className="product-preview">
      <PreviewHeader label="BlitzPOS" />
      <div className="preview-content">
        <span className="feature-symbol"><Icon size={23} strokeWidth={1.8} aria-hidden="true" /></span>
        <h3>{feature.example.label}</h3>
        <ul className="preview-rows">
          {feature.example.rows.map(([label, value], index) => (
            <li key={label}>
              <span>{label}</span>
              <span className={"preview-value preview-value-" + index}>{value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Products({ selected, onFeature }: { selected: FeatureId; onFeature: (id: FeatureId) => void }) {
  const feature = getFeature(selected);
  const categoryFeatures = features.filter(({ category }) => category === feature.category);
  const gridRef = useRef<HTMLDivElement>(null);

  useContentMotion(gridRef, selected, ".feature-description, .product-preview");

  function selectCategory(id: CategoryId) {
    const first = features.find(({ category }) => category === id);
    if (first) onFeature(first.id);
  }

  return (
    <section className="container products-section" id="produits" aria-labelledby="products-title" tabIndex={-1}>
      <div className="section-heading">
        <p className="eyebrow"><span className="eyebrow-mark" /> LES PRODUITS BLITZPOS</p>
        <h2 id="products-title">Le service, de bout en bout.</h2>
        <p>Retrouvez les commandes, le suivi du service et vos chiffres au même endroit.</p>
      </div>
      <div className="category-select" role="group" aria-label="Catégories de produits">
        {categories.map(({ id, name, icon: Icon }) => (
          <button key={id} aria-pressed={feature.category === id} onClick={() => selectCategory(id)}>
            <Icon size={19} strokeWidth={1.9} aria-hidden="true" /> {name}
          </button>
        ))}
      </div>
      <div className="product-grid" ref={gridRef}>
        <div className="feature-list" role="group" aria-label="Fonctionnalités">
          {categoryFeatures.map(({ id, name, description, icon: Icon }) => (
            <button className="feature-option" key={id} aria-pressed={selected === id} onClick={() => onFeature(id)}>
              <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
              <span>
                <strong>{name}</strong>
                {selected === id && <span className="feature-description">{description}</span>}
              </span>
              <ChevronDown size={17} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="product-stage">
          <FeaturePreview feature={feature} />
        </div>
      </div>
    </section>
  );
}

function DemoDialog({ dialogRef }: { dialogRef: React.RefObject<HTMLDialogElement | null> }) {
  const [view, setView] = useState<DemoView>("caisse");
  const [orderStatus, setOrderStatus] = useState<0 | 1 | 2>(0);
  const statuses = ["À valider", "En cuisine", "Prête"];
  const feature = getFeature(view);
  const [actionLabel, nextView, nextStatus] = demoActions[view][orderStatus];

  useContentMotion(dialogRef, `${view}-${orderStatus}`, ".demo-ticket, .product-preview, .demo-conversion");

  return (
    <dialog
      className="demo-dialog"
      ref={dialogRef}
      aria-labelledby="demo-title"
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      onClose={() => { setView("caisse"); setOrderStatus(0); }}
    >
      <div className="demo-shell">
        <div className="demo-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-mark" /> DÉMO INTERACTIVE</p>
            <h2 id="demo-title">Une commande, de la caisse à la cuisine.</h2>
          </div>
          <button className="icon-button demo-close" aria-label="Fermer la démo" onClick={() => dialogRef.current?.close()}><X size={23} /></button>
        </div>
        <div className="category-select demo-tabs" role="group" aria-label="Vues de démonstration">
          {demoViews.map(({ id, name, icon: Icon }) => (
            <button key={id} aria-pressed={view === id} onClick={() => setView(id)}>
              <Icon size={17} aria-hidden="true" /> {name}
            </button>
          ))}
        </div>
        {view === "analytics" ? (
          <>
            <FeaturePreview feature={feature} />
            <div className="demo-conversion">
              <Target size={20} aria-hidden="true" />
              <p>
                <strong>Conversion publicitaire</strong>
                <br />
                {orderStatus === 0
                  ? "Le signal d’achat sera disponible après validation de la commande web."
                  : "L’achat validé est disponible comme signal de conversion pour vos campagnes."}
              </p>
            </div>
          </>
        ) : view === "kds" && orderStatus === 0 ? (
          <div className="demo-ticket">
            <p>Validez la commande en caisse pour l’envoyer en cuisine.</p>
          </div>
        ) : (
          <div className="demo-ticket">
            <div>
              <p className="demo-ticket-label">Commande web #084</p>
              <h3>Smash burger et frites</h3>
              <p>Click &amp; collect · Retrait à 12 h 40</p>
            </div>
            <span className="preview-value" role="status">{statuses[orderStatus]}</span>
          </div>
        )}
        <div className="demo-actions">
          <button className="button button-brand" onClick={() => { setOrderStatus(nextStatus); setView(nextView); }}>
            {actionLabel}
          </button>
          {view !== "analytics" && <p>Données de démonstration</p>}
        </div>
      </div>
    </dialog>
  );
}

export function LandingPage() {
  const [concept, setConcept] = useState<ConceptId>("coffee-shop");
  const [feature, setFeature] = useState<FeatureId>("caisse");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  useLandingMotion(mainRef);

  function openDemo() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    dialog.showModal();
    animateDialogEntrance(dialog);
  }

  return (
    <div id="accueil">
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <SiteHeader onConcept={setConcept} onFeature={setFeature} onDemo={openDemo} />
      <main id="contenu" ref={mainRef}>
        <Hero onDemo={openDemo} />
        <Concepts selected={concept} onConcept={setConcept} onFeature={setFeature} />
        <Products selected={feature} onFeature={setFeature} />
        <ServiceSection onFeature={setFeature} />
        <OperationsSections />
        <SalesSection demoButton={<DemoButton onClick={openDemo} />} />
        <section className="container pricing-section" id="tarifs" aria-labelledby="pricing-title" tabIndex={-1}>
          <div className="pricing-panel">
            <div>
              <p className="eyebrow"><span className="eyebrow-mark" /> TARIFS</p>
              <h2 id="pricing-title">Votre établissement,<br /> vos besoins.</h2>
              <p>Explorez les modules qui vous intéressent, de la caisse du comptoir au suivi de plusieurs restaurants.</p>
              <DemoButton onClick={openDemo} />
            </div>
            <div className="pricing-motif" aria-hidden="true"><Zap strokeWidth={1} fill="currentColor" /></div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <Brand />
          <nav aria-label="Navigation de pied de page">
            <a href="#restaurants">Restaurants</a>
            <a href="#produits">Produits</a>
            <a href="#tarifs">Tarifs</a>
          </nav>
          <a className="back-top" href="#accueil">Haut de page</a>
        </div>
      </footer>
      <DemoDialog dialogRef={dialogRef} />
    </div>
  );
}
