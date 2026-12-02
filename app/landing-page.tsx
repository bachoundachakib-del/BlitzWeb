"use client";

import Image from "next/image";
import {
  ChevronDown,
  Menu,
  Play,
  Target,
  WifiOff,
  X,
} from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode, type RefObject } from "react";
import { BlitzMark, BlitzOutline, Brand } from "./brand";
import { ConceptsSection } from "./concepts-section";
import { animateDialogEntrance, useContentMotion, useDropdownMotion, useLandingMotion } from "./motion";
import { OperationsTabs } from "./operations-sections";
import { SaasShowcase, TestimonialsSection } from "./saas-showcase";
import { ServiceCards } from "./service-cards";
import { OnlineOrderingSection, SalesSection, ServiceSection } from "./service-sections";
import { ServiceIntro, ServiceStory } from "./service-story";
import { SiteFooter } from "./site-footer";
import {
  categories,
  chainsHref,
  conceptHref,
  concepts,
  demoViews,
  features,
  homeHref,
  productSectionLinks,
  type ConceptId,
  type FeatureId,
  type OpenFeature,
  type SitePage,
} from "./offerings";

type Feature = (typeof features)[number];
type CatalogMenu = "produits" | "services";
type NavMenu = "restaurants" | CatalogMenu;
type DemoView = (typeof demoViews)[number]["id"];

const catalogMenus = [
  {
    id: "produits",
    label: "Produits",
    title: "Les produits BlitzPOS",
    description: "Suivez le parcours d’une commande, de la caisse à la cuisine.",
    link: "Parcourir les services",
  },
  {
    id: "services",
    label: "Services",
    title: "Les services BlitzPOS",
    description: "Retrouvez les services pour prendre les commandes, piloter votre restaurant et développer vos ventes.",
    link: "Voir les services en action",
  },
] as const;

const serviceDestinations: Partial<Record<FeatureId, string>> = {
  "commande-en-ligne": "commande-en-ligne",
  kds: "service",
  stocks: "inventaire",
  optimisation: "module-ventes",
};

const extraServiceLinks = productSectionLinks.filter(({ id }) => (
  id === "pilotage" || id === "multi-etablissements" || id === "assistance"
));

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
  page,
  onConcept,
  onFeature,
  onDemo,
  onLogin,
}: {
  page: SitePage;
  onConcept: (id: ConceptId) => void;
  onFeature: OpenFeature;
  onDemo: () => void;
  onLogin: () => void;
}) {
  const [menu, setMenu] = useState<NavMenu | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const restaurantsMenuRef = useRef<HTMLDivElement>(null);
  const productsMenuRef = useRef<HTMLDivElement>(null);
  const servicesMenuRef = useRef<HTMLDivElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const menuTriggers = useRef<Partial<Record<NavMenu, HTMLButtonElement | null>>>({});

  useDropdownMotion(restaurantsMenuRef, menu === "restaurants");
  useDropdownMotion(productsMenuRef, menu === "produits");
  useDropdownMotion(servicesMenuRef, menu === "services");
  useContentMotion(navRef, mobileOpen, ".nav-link, .mobile-demo");

  function closeNavigation() {
    setMenu(null);
    setMobileOpen(false);
  }

  function openMenuFeature(id: FeatureId, event: MouseEvent<HTMLAnchorElement>, currentMenu: CatalogMenu) {
    onFeature(id, event);
    if (event.defaultPrevented) {
      const trigger = mobileOpen ? mobileTrigger.current : menuTriggers.current[currentMenu];
      trigger?.focus({ preventScroll: true });
      closeNavigation();
    }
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
        <Brand href={page === "home" ? "#accueil" : "/"} />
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
                  <a href={homeHref(page, "restaurants")} onClick={closeNavigation}>Voir les types de restaurants</a>
                </div>
                <div className="mega-column">
                  <strong>Types de restaurants</strong>
                  <div className="mega-concepts">
                    {concepts.map(({ id, name, icon: Icon }) => (
                      <a key={id} href={conceptHref(page, id)} onClick={() => { onConcept(id); closeNavigation(); }}>
                        <Icon size={18} aria-hidden="true" /> {name}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="mega-column">
                  <strong>Pendant le service</strong>
                  <a href={homeHref(page, "services")} onClick={closeNavigation}>Caisse et commandes</a>
                  <a href={homeHref(page, "service")} onClick={closeNavigation}>Écran cuisine et gestion des tables</a>
                  <a href={chainsHref} aria-current={page === "chaines" ? "page" : undefined} onClick={closeNavigation}>Pilotage des chaînes</a>
                </div>
              </div>
            </div>
          </div>
          {catalogMenus.map(({ id: menuId, label, title, description, link }) => {
            const isServices = menuId === "services";
            const sectionLinks = isServices ? extraServiceLinks : productSectionLinks;

            return (
              <div className="nav-group" key={menuId}>
                <button
                  className="nav-link"
                  ref={(node) => { menuTriggers.current[menuId] = node; }}
                  aria-expanded={menu === menuId}
                  aria-controls={`${menuId}-menu`}
                  onClick={() => setMenu(menu === menuId ? null : menuId)}
                >
                  {label} <ChevronDown size={14} aria-hidden="true" />
                </button>
                <div
                  className="mega-menu"
                  id={`${menuId}-menu`}
                  ref={isServices ? servicesMenuRef : productsMenuRef}
                  data-open={menu === menuId}
                  inert={menu !== menuId}
                >
                  <div className="container mega-content mega-products-content">
                    <div className="mega-intro">
                      <BlitzMark className="mega-mark" />
                      <strong>{title}</strong>
                      <p>{description}</p>
                      <a href={homeHref(page, "services")} onClick={closeNavigation}>{link}</a>
                    </div>
                    {categories.map(({ id, name }) => (
                      <div className="mega-column" key={id}>
                        <strong>{name}</strong>
                        {features.filter((feature) => feature.category === id).map((feature) => {
                          const section = isServices || feature.id === "commande-en-ligne" ? serviceDestinations[feature.id] : undefined;
                          return (
                            <a
                              key={feature.id}
                              href={homeHref(page, section ?? "produits")}
                              aria-haspopup={section ? undefined : "dialog"}
                              onClick={section ? closeNavigation : (event) => openMenuFeature(feature.id, event, menuId)}
                            >
                              {isServices && feature.id === "caisse" ? "Caisse restaurant hors ligne" : feature.name}
                            </a>
                          );
                        })}
                        {sectionLinks.filter((entry) => entry.category === id).map((entry) => (
                          <a key={entry.id} href={entry.id === "multi-etablissements" ? chainsHref : homeHref(page, entry.id)} aria-current={entry.id === "multi-etablissements" && page === "chaines" ? "page" : undefined} onClick={closeNavigation}>{entry.label}</a>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
          <a className="nav-link" href="/tarifs/" aria-current={page === "tarifs" ? "page" : undefined}>Tarifs</a>
          <a className="nav-link" href="/materiel/" aria-current={page === "materiel" ? "page" : undefined}>Matériel</a>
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

function FeatureDialog({ feature, onClose }: { feature: Feature | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    if (feature) openDialog(ref.current);
  }, [feature]);

  return (
    <dialog
      className="demo-dialog"
      ref={ref}
      aria-labelledby={feature ? "feature-title" : undefined}
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      onClose={onClose}
    >
      {feature && (
        <div className="demo-shell">
          <div className="demo-heading">
            <h2 id="feature-title">{feature.name}</h2>
            <button type="button" className="icon-button demo-close" aria-label="Fermer la fiche produit" onClick={() => ref.current?.close()}><X size={23} /></button>
          </div>
          <p className="feature-description">{feature.description}</p>
          <FeaturePreview feature={feature} />
        </div>
      )}
    </dialog>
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
          <h2 id="demo-title">Une commande, de la caisse à la cuisine.</h2>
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

type SiteFrameProps = {
  page: SitePage;
  mainRef?: RefObject<HTMLElement | null>;
  children: (actions: {
    openDemo: () => void;
    openFeature: OpenFeature;
    concept: ConceptId;
    setConcept: (id: ConceptId) => void;
  }) => ReactNode;
};

export function SiteFrame({ page, mainRef, children }: SiteFrameProps) {
  const [concept, setConcept] = useState<ConceptId>("coffee-shop");
  const [featureId, setFeatureId] = useState<FeatureId | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const loginRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (page !== "home") return;
    const id = new URLSearchParams(window.location.search).get("concept");
    const match = concepts.find((entry) => entry.id === id);
    if (match) setConcept(match.id);
  }, [page]);

  const openDemo = () => openDialog(dialogRef.current);
  const openLogin = () => openDialog(loginRef.current);
  const openFeature: OpenFeature = (id, event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    setFeatureId(id);
  };

  return (
    <div id="accueil">
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <SiteHeader page={page} onConcept={setConcept} onFeature={openFeature} onDemo={openDemo} onLogin={openLogin} />
      <main id="contenu" ref={mainRef}>
        {children({ openDemo, openFeature, concept, setConcept })}
      </main>
      <SiteFooter page={page} onConcept={setConcept} onFeature={openFeature} demoButton={<DemoButton onClick={openDemo} />} loginButton={<LoginButton onOpen={openLogin} />} />
      <FeatureDialog feature={featureId ? getFeature(featureId) : null} onClose={() => setFeatureId(null)} />
      <DemoDialog dialogRef={dialogRef} />
      {!loginUrl && <LoginDialog dialogRef={loginRef} />}
    </div>
  );
}

export function LandingPage() {
  const mainRef = useRef<HTMLElement>(null);
  useLandingMotion(mainRef);

  return (
    <SiteFrame page="home" mainRef={mainRef}>
      {({ openDemo, openFeature, concept, setConcept }) => (
        <>
          <Hero onDemo={openDemo} />
          <div className="product-suite" id="produits">
            <ServiceCards onFeature={openFeature} />
            <OnlineOrderingSection />
            <ServiceSection onFeature={openFeature} />
            <ServiceIntro demoButton={<DemoButton onClick={openDemo} />} />
          </div>
          <SaasShowcase onFeature={openFeature}>
            <OperationsTabs demoButton={<DemoButton onClick={openDemo} />} />
            <SalesSection demoButton={<DemoButton onClick={openDemo} />} />
          </SaasShowcase>
          <ServiceStory onFeature={openFeature} />
          <TestimonialsSection onFeature={openFeature} />
          <ConceptsSection selected={concept} onConcept={setConcept} />
        </>
      )}
    </SiteFrame>
  );
}
