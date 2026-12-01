import Image from "next/image";
import { CircleCheck } from "lucide-react";
import type { ReactNode } from "react";
import { BlitzMark, BlitzOutline, Brand } from "./brand";
import { conceptHref, concepts, homeHref, type ConceptId, type OpenFeature, type SitePage } from "./offerings";

const footerConcepts: ConceptId[] = ["restaurant", "pizzeria", "fast-food", "sushi", "grillades", "gastronomie"];
const footerBenefits = [
  "Une caisse qui fonctionne même hors ligne.",
  "Vos commandes réunies du site à la cuisine.",
  "Une assistance 24/7 capable d’intervenir à distance.",
];

export function SiteFooter({
  page,
  onConcept,
  onFeature,
  demoButton,
  loginButton,
}: {
  page: SitePage;
  onConcept: (id: ConceptId) => void;
  onFeature: OpenFeature;
  demoButton: ReactNode;
  loginButton: ReactNode;
}) {
  return (
    <footer className="site-footer">
      <section className="footer-banner" aria-labelledby="footer-banner-title">
        <div className="footer-banner-media">
          <Image src="/images/blitz-footer-caisse.webp" alt="" fill sizes="100vw" />
        </div>
        <div className="container footer-banner-layout">
          <div className="footer-banner-copy">
            <h2 id="footer-banner-title">Prêt pour le <span><BlitzOutline className="footer-banner-outline" />service ?</span></h2>
            <ul className="footer-banner-benefits">
              {footerBenefits.map((benefit) => (
                <li key={benefit}><CircleCheck size={24} strokeWidth={1.7} aria-hidden="true" /> <span>{benefit}</span></li>
              ))}
            </ul>
            {demoButton}
          </div>
        </div>
      </section>
      <div className="footer-tail">
        <BlitzMark className="footer-motif footer-motif-top" />
        <BlitzMark className="footer-motif footer-motif-bottom" />
        <div className="container footer-panel">
          <nav className="footer-nav" aria-label="Navigation de pied de page">
            <div className="footer-brand"><Brand href={page === "home" ? "#accueil" : "/"} /><p>La caisse connectée pour les restaurants.</p></div>
            <div>
              <h2>Restaurants</h2>
              <ul>
                {footerConcepts.map((id) => (
                  <li key={id}><a href={conceptHref(page, id)} onClick={() => onConcept(id)}>{concepts.find((concept) => concept.id === id)?.name}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Produits</h2>
              <ul>
                <li><a href={homeHref(page, "offres")}>Galerie des services</a></li>
                <li><a href={homeHref(page, "produits")} aria-haspopup="dialog" onClick={(event) => onFeature("caisse", event)}>Caisse hors ligne</a></li>
                <li><a href={homeHref(page, "service")}>Écran cuisine (KDS)</a></li>
                <li><a href={homeHref(page, "produits")} aria-haspopup="dialog" onClick={(event) => onFeature("commande-en-ligne", event)}>Commandes en ligne</a></li>
                <li><a href={homeHref(page, "inventaire")}>Gestion de l’inventaire</a></li>
                <li><a href="/tarifs/" aria-current={page === "tarifs" ? "page" : undefined}>Tarifs</a></li>
                <li><a href="/materiel/" aria-current={page === "materiel" ? "page" : undefined}>Matériel</a></li>
              </ul>
            </div>
            <div>
              <h2>Pilotage</h2>
              <ul>
                <li><a href={homeHref(page, "pilotage")}>Tableau de bord</a></li>
                <li><a href={homeHref(page, "multi-etablissements")}>Chaînes de restaurants</a></li>
                <li><a href={homeHref(page, "module-ventes")}>Optimisation des ventes</a></li>
                <li><a href={homeHref(page, "saas")}>Technologie BlitzPOS</a></li>
              </ul>
            </div>
            <div>
              <h2>BlitzPOS</h2>
              <ul>
                <li>{loginButton}</li>
                <li><a href={homeHref(page, "assistance")}>Assistance 24/7</a></li>
                <li><a href={homeHref(page, "temoignages")}>Témoignages</a></li>
              </ul>
            </div>
          </nav>
          <div className="footer-contact">
            <div><h2>Une question sur BlitzPOS ?</h2><p>Assistance technique 24/7 et dépannage à distance.</p></div>
            <div className="footer-actions">
              <a className="button login-button" href={homeHref(page, "assistance")}>Voir l’assistance</a>
              {demoButton}
            </div>
          </div>
          <div className="footer-bottom">
            <small>© 2026 BlitzPOS</small>
            <a href="#accueil">Haut de page</a>
          </div>
        </div>
        <div className="footer-end"><Brand href={page === "home" ? "#accueil" : "/"} /></div>
      </div>
    </footer>
  );
}
