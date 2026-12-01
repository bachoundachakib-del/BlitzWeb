"use client";

import Image from "next/image";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Play,
  Target,
  WifiOff,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BlitzMark, BlitzOutline, Brand } from "./brand";
import { ConceptsSection } from "./concepts-section";
import { animateDialogEntrance, useContentMotion, useDropdownMotion, useLandingMotion } from "./motion";
import { OperationsSections } from "./operations-sections";
import { SaasShowcase, TestimonialsSection } from "./saas-showcase";
import { ServiceCards } from "./service-cards";
import { SalesSection, ServiceSection } from "./service-sections";
import { ServiceIntro, ServiceStory } from "./service-story";
import { SiteFooter, SupportSection } from "./site-footer";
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

const featureImages: Record<FeatureId, string> = {
  caisse: "/images/cartes/caisse.webp",
  "commande-en-ligne": "/images/cartes/enligne.webp",
  "click-collect": "/images/service-au-comptoir.webp",
  livraison: "/images/blitz-livraison.webp",
  "commande-qr": "/images/cartes/qr.webp",
  tables: "/images/activites/restaurant.webp",
  kds: "/images/blitz-cuisine.webp",
  stocks: "/images/blitz-inventaire.webp",
  "suivi-caisse": "/images/blitz-pilotage.webp",
  "avis-qr": "/images/blitz-avis.webp",
  optimisation: "/images/cartes/optimisation.webp",
  fidelite: "/images/blitz-fidelite.webp",
  analytics: "/images/cartes/analytics.webp",
};

const loginUrl = process.env.NEXT_PUBLIC_BLITZPOS_LOGIN_URL;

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

function DemoButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="button button-brand" onClick={onClick}>
      <span className="play-icon"><Play size={12} fill="currentColor" aria-hidden="true" /></span>
      Voir la démo
    </button>
  );
}

function LoginButton({ onOpen }: { onOpen: () => void }) {
  if (loginUrl) return <a className="button login-button" href={loginUrl}>Connexion</a>;
  return <button className="button login-button" onClick={onOpen} aria-haspopup="dialog">Connexion</button>;
}

function SiteHeader({
  onConcept,
  onFeature,
  onDemo,
  onLogin,
}: {
  onConcept: (id: ConceptId) => void;
  onFeature: (id: FeatureId) => void;
  onDemo: () => void;
  onLogin: () => void;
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
              <div className="container mega-content mega-restaurants-content">
                <div className="mega-intro">
                  <BlitzMark className="mega-mark" />
                  <strong>BlitzPOS pour la restauration</strong>
                  <p>Une caisse pour le comptoir, la salle et les commandes en ligne.</p>
                  <a href="#restaurants" onClick={closeNavigation}>Voir les types de restaurants</a>
                </div>
                <div className="mega-column">
                  <strong>Types de restaurants</strong>
                  <div className="mega-concepts">
                    {concepts.map(({ id, name, icon: Icon }) => (
                      <a key={id} href="#restaurants" onClick={() => { onConcept(id); closeNavigation(); }}>
                        <Icon size={18} aria-hidden="true" /> {name}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="mega-column">
                  <strong>Pendant le service</strong>
                  <a href="#services" onClick={closeNavigation}>Caisse et commandes</a>
                  <a href="#service" onClick={closeNavigation}>Écran cuisine et gestion des tables</a>
                  <a href="#multi-etablissements" onClick={closeNavigation}>Pilotage des chaînes</a>
                </div>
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
              <div className="container mega-content mega-products-content">
                <div className="mega-intro">
                  <BlitzMark className="mega-mark" />
                  <strong>Les produits BlitzPOS</strong>
                  <p>Suivez le parcours d’une commande, de la caisse à la cuisine.</p>
                  <a href="#services" onClick={closeNavigation}>Parcourir les services</a>
                </div>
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
        <div className="header-actions">
          <LoginButton onOpen={onLogin} />
          <div className="header-demo"><DemoButton onClick={onDemo} /></div>
        </div>
      </div>
    </header>
  );
}

function Hero({ onDemo }: { onDemo: () => void }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-photo">
        <Image src="/images/blitz-hero.webp" alt="" fill preload sizes="100vw" />
      </div>
      <BlitzOutline className="hero-wide-outline" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <h1 id="hero-title">La caisse qui tient <span className="hero-highlight"><BlitzOutline className="hero-title-outline" />le rush.</span></h1>
          <p className="hero-description">
            Gardez le rythme en salle et en cuisine. BlitzPOS réunit les commandes sur place, à emporter et en ligne, jusqu’à l’encaissement.
          </p>
          <p className="hero-offline"><WifiOff size={19} aria-hidden="true" /> Votre caisse fonctionne même hors ligne.</p>
          <div className="hero-actions">
            <DemoButton onClick={onDemo} />
            <a className="text-link" href="#offres">Explorer les produits</a>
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
  const [hovered, setHovered] = useState<FeatureId | null>(null);
  const [focused, setFocused] = useState<FeatureId | null>(null);
  const feature = getFeature(selected);
  const categoryFeatures = features.filter(({ category }) => category === feature.category);
  const previewId = hovered ?? focused;
  const preview = categoryFeatures.find(({ id }) => id === previewId) ?? feature;

  function selectCategory(id: CategoryId) {
    setHovered(null);
    setFocused(null);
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
      <div className="product-grid">
        <div className="feature-list" role="group" aria-label="Fonctionnalités" data-preview={previewId !== null}>
          {categoryFeatures.map(({ id, name }) => (
            <button
              type="button"
              className="feature-option"
              key={id}
              aria-pressed={selected === id}
              aria-controls="product-visual"
              data-preview={previewId === id}
              onClick={() => onFeature(id)}
              onPointerEnter={(event) => { if (event.pointerType !== "touch") setHovered(id); }}
              onPointerLeave={() => setHovered(null)}
              onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setFocused(id); }}
              onBlur={() => setFocused(null)}
            >
              <span>{name}</span>
              <ArrowRight size={22} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="product-visual" id="product-visual">
          {categoryFeatures.map(({ id, description, example }) => (
            <figure className="product-frame" key={id} data-active={preview.id === id} aria-hidden={preview.id !== id}>
              <Image src={featureImages[id]} alt="" fill sizes="(max-width: 760px) 90vw, 700px" />
              <figcaption>
                <h3>{example.label}</h3>
                <p>{description}</p>
              </figcaption>
            </figure>
          ))}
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
                  : "L’achat validé sert de signal de conversion pour vos campagnes Facebook et Instagram."}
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
          <p>Exemple illustratif</p>
        </div>
      </div>
    </dialog>
  );
}

function LoginDialog({ dialogRef }: { dialogRef: React.RefObject<HTMLDialogElement | null> }) {
  return (
    <dialog
      className="demo-dialog login-dialog"
      ref={dialogRef}
      id="connexion"
      aria-labelledby="login-title"
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
    >
      <div className="demo-shell">
        <div className="demo-heading">
          <h2 id="login-title">Connexion à BlitzPOS</h2>
          <button className="icon-button demo-close" aria-label="Fermer la connexion" onClick={() => dialogRef.current?.close()}><X size={23} /></button>
        </div>
        <p>Pour accéder à votre compte, utilisez le lien de connexion fourni par votre établissement.</p>
      </div>
    </dialog>
  );
}

function openDialog(dialog: HTMLDialogElement | null) {
  if (!dialog || dialog.open) return;

  dialog.showModal();
  animateDialogEntrance(dialog);
}

export function LandingPage() {
  const [concept, setConcept] = useState<ConceptId>("coffee-shop");
  const [feature, setFeature] = useState<FeatureId>("caisse");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const loginRef = useRef<HTMLDialogElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  useLandingMotion(mainRef);

  const openDemo = () => openDialog(dialogRef.current);
  const openLogin = () => openDialog(loginRef.current);

  return (
    <div id="accueil">
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <SiteHeader onConcept={setConcept} onFeature={setFeature} onDemo={openDemo} onLogin={openLogin} />
      <main id="contenu" ref={mainRef}>
        <Hero onDemo={openDemo} />
        <div className="product-suite">
          <ServiceCards onFeature={setFeature} />
          <Products selected={feature} onFeature={setFeature} />
          <ServiceSection onFeature={setFeature} />
          <ServiceIntro demoButton={<DemoButton onClick={openDemo} />} />
          <section className="container pricing-section" id="tarifs" aria-labelledby="pricing-title" tabIndex={-1}>
            <div className="pricing-panel">
              <div>
                <p className="eyebrow"><span className="eyebrow-mark" /> TARIFS</p>
                <h2 id="pricing-title">Votre établissement,<br /> vos besoins.</h2>
                <p>Explorez les modules qui vous intéressent, de la caisse du comptoir au suivi de plusieurs restaurants.</p>
                <DemoButton onClick={openDemo} />
              </div>
              <div className="pricing-motif" aria-hidden="true"><BlitzMark /></div>
            </div>
          </section>
        </div>
        <SaasShowcase onFeature={setFeature}>
          <OperationsSections />
          <SalesSection demoButton={<DemoButton onClick={openDemo} />} />
          <SupportSection demoButton={<DemoButton onClick={openDemo} />} />
        </SaasShowcase>
        <ServiceStory onFeature={setFeature} />
        <TestimonialsSection onFeature={setFeature} />
        <ConceptsSection selected={concept} onConcept={setConcept} />
      </main>
      <SiteFooter onConcept={setConcept} onFeature={setFeature} demoButton={<DemoButton onClick={openDemo} />} loginButton={<LoginButton onOpen={openLogin} />} />
      <DemoDialog dialogRef={dialogRef} />
      {!loginUrl && <LoginDialog dialogRef={loginRef} />}
    </div>
  );
}
