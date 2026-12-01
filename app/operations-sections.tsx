import { Building2, ChefHat, Check, ClipboardList, Package, Scale, Smartphone } from "lucide-react";
import { formatDA } from "./offerings";
import { PreviewHeader } from "./preview-header";

const locations = [
  { name: "Alger Centre", sales: 86400, potatoesKg: 18.6 },
  { name: "Hydra", sales: 72600, potatoesKg: 15.4 },
  { name: "Bab Ezzouar", sales: 63000, potatoesKg: 12 },
];

const networkSales = locations.reduce((total, location) => total + location.sales, 0);
const networkPotatoes = locations.reduce((total, location) => total + location.potatoesKg, 0);
const kilos = new Intl.NumberFormat("fr-DZ", { style: "unit", unit: "kilogram" });

export function OperationsSections() {
  return (
    <div className="operations-sections">
      <section className="operations-band" id="inventaire" aria-labelledby="inventory-title" tabIndex={-1}>
        <div className="container operations-row" data-scroll-reveal>
          <div className="operations-copy">
            <p className="eyebrow"><span className="eyebrow-mark" /> GESTION DE L’INVENTAIRE</p>
            <h2 id="inventory-title">Vos stocks, au gramme près.</h2>
            <p>Maîtrisez vos pertes de la réception à l’assiette. BlitzPOS comptabilise les variations de poids à la cuisson pour vous aider à distinguer la perte de cuisson d’un écart de stock.</p>
            <ul className="operations-points">
              <li><Check size={18} aria-hidden="true" /> Comparez le stock théorique au stock réel.</li>
              <li><Check size={18} aria-hidden="true" /> Comptabilisez les quantités utilisées par recette.</li>
            </ul>
          </div>
          <div className="operations-visual inventory-visual">
            <div className="product-preview">
              <PreviewHeader label="Inventaire BlitzPOS" />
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
      </section>

      <section className="operations-band remote-band" id="pilotage" aria-labelledby="remote-title" tabIndex={-1}>
        <div className="container operations-row operations-row-reverse" data-scroll-reveal>
          <div className="operations-copy">
            <p className="eyebrow"><span className="eyebrow-mark" /> PILOTAGE EN LIGNE</p>
            <h2 id="remote-title">Gardez un œil sur votre restaurant, où que vous soyez.</h2>
            <p>Où que vous soyez dans le monde, consultez votre chiffre d’affaires, vos commandes et vos opérations de caisse depuis le tableau de bord BlitzPOS, sur téléphone ou ordinateur.</p>
            <ul className="operations-points">
              <li><Check size={18} aria-hidden="true" /> Retrouvez le rapport de fin de journée après la clôture.</li>
              <li><Check size={18} aria-hidden="true" /> Consultez votre inventaire et les produits à réapprovisionner.</li>
            </ul>
          </div>
          <div className="operations-visual remote-visual">
            <div className="product-preview">
              <PreviewHeader label="Tableau de bord BlitzPOS" />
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
                  <li><ChefHat size={17} aria-hidden="true" /> En cuisine <strong>8</strong></li>
                  <li><ClipboardList size={17} aria-hidden="true" /> Rapport de fin de journée <strong>Veille</strong></li>
                  <li><Package size={17} aria-hidden="true" /> Articles à réapprovisionner <strong>2</strong></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container network-section" id="multi-etablissements" aria-labelledby="network-title" tabIndex={-1}>
        <div className="network-panel" data-scroll-reveal>
          <div className="operations-copy">
            <p className="eyebrow"><span className="eyebrow-mark" /> CHAÎNES DE RESTAURANTS</p>
            <h2 id="network-title">Toute votre chaîne, dans une seule vue.</h2>
            <p>Comparez le chiffre d’affaires de chaque adresse et retrouvez le total de la chaîne. Suivez aussi les quantités utilisées pour chaque produit, par restaurant et pour l’ensemble de vos établissements.</p>
          </div>
          <div className="product-preview network-preview">
            <PreviewHeader label="Chiffres de la chaîne" />
            <div className="network-table-wrap">
              <table className="network-table">
                <caption>Aujourd’hui · Ventes et consommation de pommes de terre</caption>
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
      </section>
    </div>
  );
}
