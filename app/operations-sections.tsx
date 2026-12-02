import Image from "next/image";
import { Building2, Check, ClipboardList, Headphones, Package, Scale, Smartphone, Users, Wallet, Wrench } from "lucide-react";
import { useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useContentMotion } from "./motion";
import { chainsHref, formatDA } from "./offerings";

const tabs = [
  { id: "inventaire", label: "Inventaire", icon: Package },
  { id: "pilotage", label: "Pilotage", icon: Smartphone },
  { id: "multi-etablissements", label: "Chaînes", icon: Building2 },
  { id: "assistance", label: "Assistance", icon: Headphones },
] as const;

type OperationsTab = (typeof tabs)[number]["id"];

function tabFromHash(hash: string) {
  return tabs.find(({ id }) => hash === `#${id}`)?.id;
}

const locations = [
  { name: "Alger Centre", sales: 86400, potatoesKg: 18.6 },
  { name: "Hydra", sales: 72600, potatoesKg: 15.4 },
  { name: "Bab Ezzouar", sales: 63000, potatoesKg: 12 },
];

const networkSales = locations.reduce((total, location) => total + location.sales, 0);
const networkPotatoes = locations.reduce((total, location) => total + location.potatoesKg, 0);
const kilos = new Intl.NumberFormat("fr-DZ", { style: "unit", unit: "kilogram" });

export function OperationsTabs({ demoButton }: { demoButton: ReactNode }) {
  const [active, setActive] = useState<OperationsTab>("inventaire");
  const tabListRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    function syncHash() {
      const tab = tabFromHash(window.location.hash);
      if (tab) setActive(tab);
    }

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useContentMotion(panelsRef, active, ".operations-tab-panel:not([hidden]) > *");

  function selectTab(tab: OperationsTab) {
    setActive(tab);
    if (tabFromHash(window.location.hash)) {
      window.history.replaceState(window.history.state, "", `#${tab}`);
    }
  }

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const destinations: Record<string, number> = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const next = destinations[event.key];
    if (next === undefined) return;

    event.preventDefault();
    selectTab(tabs[next].id);
    tabListRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus({ preventScroll: true });
  }

  function panelProps(tab: OperationsTab) {
    return {
      className: "operations-tab-panel",
      id: `${tab}-panel`,
      role: "tabpanel",
      "aria-labelledby": tab,
      hidden: active !== tab,
      tabIndex: 0,
    };
  }

  return (
    <section className="container operations-tabs" aria-label="Gestion de votre restaurant">
      <div className="operations-tab-list" role="tablist" aria-label="Modules de gestion BlitzPOS" ref={tabListRef}>
        {tabs.map(({ id, label, icon: Icon }, index) => (
          <button
            key={id}
            id={id}
            type="button"
            role="tab"
            aria-controls={`${id}-panel`}
            aria-selected={active === id}
            tabIndex={active === id ? 0 : -1}
            onClick={() => selectTab(id)}
            onKeyDown={(event) => handleTabKey(event, index)}
          >
            <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>
      <div className="operations-tab-panels" ref={panelsRef}>
        <div {...panelProps("inventaire")}>
          <div className="operations-copy">
            <h2 id="inventory-title">Vos stocks, au gramme près.</h2>
            <p>Maîtrisez vos pertes de la réception à l’assiette. BlitzPOS comptabilise les variations de poids à la cuisson pour vous aider à distinguer la perte de cuisson d’un écart de stock.</p>
            <ul className="operations-points">
              <li><Check size={18} aria-hidden="true" /> Comparez le stock théorique au stock réel.</li>
              <li><Check size={18} aria-hidden="true" /> Comptabilisez les quantités utilisées par recette.</li>
            </ul>
          </div>
          <div className="operations-visual">
            <div className="product-preview">
              <div className="preview-content operations-preview">
                <div className="operations-preview-title">
                  <span className="feature-symbol"><Scale size={21} aria-hidden="true" /></span>
                  <div><h3>Rendement à la cuisson</h3><p>Exemple avec un lot de poulet</p></div>
                </div>
                <dl className="inventory-measures">
                  <div>
                    <dt>Poids cru</dt><dd>1 000 g</dd>
                  </div>
                  <div>
                    <dt>Poids cuit</dt><dd>700 g</dd>
                  </div>
                </dl>
                <div className="inventory-loss"><span>Perte de poids à la cuisson</span><strong>300 g · 30 %</strong></div>
              </div>
            </div>
          </div>
        </div>
        <div {...panelProps("pilotage")}>
          <div className="operations-copy">
            <h2 id="remote-title">Gardez un œil sur votre restaurant, où que vous soyez.</h2>
            <p>Depuis votre téléphone, suivez votre restaurant où que vous soyez. La caisse continue d’enregistrer les ventes en cas de coupure Internet. Le tableau de bord affiche les dernières données synchronisées et se met à jour au retour de la connexion.</p>
            <ul className="operations-points">
              <li><Check size={18} aria-hidden="true" /> Consultez les recettes, le chiffre d’affaires et le rapport de fin de journée.</li>
              <li><Check size={18} aria-hidden="true" /> Suivez les stocks, les pertes et le gaspillage enregistré.</li>
              <li><Check size={18} aria-hidden="true" /> Vérifiez les arrivées et les départs de l’équipe grâce aux pointages.</li>
              <li><Check size={18} aria-hidden="true" /> Comparez les espèces comptées au solde attendu et repérez les écarts de caisse.</li>
            </ul>
          </div>
          <div className="operations-visual">
            <div className="product-preview">
              <div className="preview-content operations-preview">
                <div className="operations-preview-title">
                  <span className="feature-symbol"><Smartphone size={21} aria-hidden="true" /></span>
                  <div><h3>Le service d’aujourd’hui</h3><p>{locations[0].name}</p></div>
                </div>
                <dl className="remote-numbers">
                  <div><dt>Chiffre d’affaires</dt><dd>{formatDA(locations[0].sales)}</dd></div>
                  <div><dt>Commandes du jour</dt><dd>124</dd></div>
                </dl>
                <ul className="remote-states">
                  <li><Package size={17} aria-hidden="true" /> Gaspillage enregistré <strong>2,4 kg</strong></li>
                  <li><Users size={17} aria-hidden="true" /> Employés présents <strong>6 sur 7</strong></li>
                  <li><Wallet size={17} aria-hidden="true" /> Écart de caisse <strong>{formatDA(-850)}</strong></li>
                  <li><ClipboardList size={17} aria-hidden="true" /> Rapport de fin de journée <strong>Veille</strong></li>
                  <li><Package size={17} aria-hidden="true" /> Articles à réapprovisionner <strong>2</strong></li>
                </ul>
                <p className="preview-note">Exemple illustratif</p>
              </div>
            </div>
          </div>
        </div>
        <div {...panelProps("multi-etablissements")}>
          <div className="operations-copy">
            <h2 id="network-title">Toute votre chaîne, dans une seule vue.</h2>
            <p>Comparez le chiffre d’affaires de chaque adresse et retrouvez le total de la chaîne. Suivez aussi les quantités utilisées pour chaque produit, par restaurant et pour l’ensemble de vos établissements.</p>
            <a className="text-link" href={chainsHref}>Découvrir le module Chaînes de restauration</a>
          </div>
          <div className="operations-visual">
            <div className="product-preview network-preview">
              <div className="network-table-wrap">
                <table className="network-table">
                  <caption>Exemple du jour · Ventes et consommation de pommes de terre</caption>
                  <thead>
                    <tr><th scope="col">Restaurant</th><th scope="col">Chiffre d’affaires</th><th scope="col">Quantité</th></tr>
                  </thead>
                  <tbody>
                    {locations.map(({ name, sales, potatoesKg }) => (
                      <tr key={name}>
                        <th scope="row"><span><Building2 size={15} aria-hidden="true" /> {name}</span></th>
                        <td>{formatDA(sales)}</td><td>{kilos.format(potatoesKg)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr><th scope="row">Total chaîne</th><td>{formatDA(networkSales)}</td><td>{kilos.format(networkPotatoes)}</td></tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
        <div {...panelProps("assistance")}>
          <div className="operations-copy">
            <h2 id="support-title">Un problème en plein service ? On intervient à distance.</h2>
            <p>Si une opération vous bloque, l’équipe BlitzPOS est joignable 24 heures sur 24, 7 jours sur 7. Depuis notre plateforme en ligne, nous pouvons diagnostiquer le problème technique et intervenir à distance avec vous pour vous aider à reprendre le service.</p>
            <ul className="operations-points">
              <li><Headphones size={19} aria-hidden="true" /> Une équipe disponible de jour comme de nuit.</li>
              <li><Wrench size={19} aria-hidden="true" /> Diagnostic et dépannage à distance depuis BlitzPOS.</li>
            </ul>
            {demoButton}
          </div>
          <div className="operations-visual">
            <div className="support-photo">
              <Image src="/images/blitz-support.webp" alt="Un membre de l’équipe d’assistance répond à un appel." fill sizes="(max-width: 760px) 90vw, 570px" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
