"use client";

import Image from "next/image";
import { Banknote, Clock3, MapPin, Package, Scale, Users } from "lucide-react";
import { useRef, useState } from "react";
import { BlitzMark } from "./brand";
import { SiteFrame } from "./landing-page";
import { useContentMotion } from "./motion";
import { formatDA } from "./offerings";

const restaurants = [
  { name: "Alger Centre", sales: 86400, stockAlerts: 2, wasteGrams: 2400, present: 6, scheduled: 7 },
  { name: "Oran", sales: 72600, stockAlerts: 1, wasteGrams: 1300, present: 5, scheduled: 5 },
  { name: "Constantine", sales: 63000, stockAlerts: 3, wasteGrams: 1800, present: 4, scheduled: 5 },
] as const;

type Restaurant = (typeof restaurants)[number];
type RestaurantName = Restaurant["name"];
const allRestaurants = "Tout le réseau";
const filters = [allRestaurants, ...restaurants.map(({ name }) => name)] as const;
const emptyTotals = { sales: 0, stockAlerts: 0, wasteGrams: 0, present: 0, scheduled: 0 };
const kilograms = new Intl.NumberFormat("fr-DZ", { style: "unit", unit: "kilogram" });
const formatWaste = (grams: number) => kilograms.format(grams / 1000);
const formatPresence = (present: number, scheduled: number) => `${present} sur ${scheduled}`;

function NetworkDashboard() {
  const [selected, setSelected] = useState<RestaurantName | typeof allRestaurants>(allRestaurants);
  const summaryRef = useRef<HTMLDivElement>(null);
  const visibleRestaurants: readonly Restaurant[] = selected === allRestaurants ? restaurants : restaurants.filter(({ name }) => name === selected);
  const totals = visibleRestaurants.reduce<typeof emptyTotals>((sum, current) => ({
    sales: sum.sales + current.sales,
    stockAlerts: sum.stockAlerts + current.stockAlerts,
    wasteGrams: sum.wasteGrams + current.wasteGrams,
    present: sum.present + current.present,
    scheduled: sum.scheduled + current.scheduled,
  }), emptyTotals);
  const metrics = [
    { label: "Recettes du jour", value: formatDA(totals.sales), icon: Banknote },
    { label: "Articles à réapprovisionner", value: totals.stockAlerts, icon: Package },
    { label: "Gaspillage enregistré", value: formatWaste(totals.wasteGrams), icon: Scale },
    { label: "Équipe présente", value: formatPresence(totals.present, totals.scheduled), icon: Users },
  ];

  useContentMotion(summaryRef, selected, ".chain-metrics > div, .chain-restaurant-list > li");

  return (
    <section className="chain-dashboard" id="tableau-reseau" aria-labelledby="chain-dashboard-title">
      <div className="container">
        <div className="chain-dashboard-intro">
          <h2 id="chain-dashboard-title">Du réseau à chaque adresse.</h2>
          <p>Comparez la journée de vos restaurants, puis sélectionnez une adresse pour consulter ses chiffres. Le tableau ci-dessous utilise des données d’exemple.</p>
        </div>
        <div className="chain-dashboard-panel">
          <div className="chain-dashboard-toolbar">
            <span><MapPin size={19} aria-hidden="true" /> Établissement</span>
            <div className="chain-filters" role="group" aria-label="Choisir un établissement">
              {filters.map((name) => (
                <button key={name} type="button" aria-pressed={name === selected} onClick={() => setSelected(name)}>{name}</button>
              ))}
            </div>
          </div>
          <div ref={summaryRef}>
            <p className="chain-sr-only" role="status">{selected}. {metrics.map(({ label, value }) => `${label} ${value}`).join(". ")}</p>
            <dl className="chain-metrics">
              {metrics.map(({ label, value, icon: Icon }) => (
                <div key={label}>
                  <dt><Icon size={18} aria-hidden="true" /><span>{label}</span></dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <ul className="chain-restaurant-list" aria-label="Détail par restaurant">
              {visibleRestaurants.map(({ name, sales, stockAlerts, wasteGrams, present, scheduled }) => (
                <li key={name}>
                  <h3><MapPin size={18} aria-hidden="true" />{name}</h3>
                  <dl>
                    <div><dt>Recettes du jour</dt><dd>{formatDA(sales)}</dd></div>
                    <div><dt>Articles à réapprovisionner</dt><dd>{stockAlerts}</dd></div>
                    <div><dt>Gaspillage</dt><dd>{formatWaste(wasteGrams)}</dd></div>
                    <div><dt>Équipe présente</dt><dd>{formatPresence(present, scheduled)}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ChainsPage() {
  return (
    <SiteFrame page="chaines">
      {({ openDemo }) => (
        <div className="chains-page">
          <section className="container chain-hero" aria-labelledby="chain-title">
            <div className="chain-hero-copy">
              <h1 id="chain-title">Votre chaîne, <span>une seule vue.</span></h1>
              <p>Gérez plusieurs restaurants en même temps, dans une même ville ou à travers l’Algérie. Comparez les recettes, les inventaires, le gaspillage et la présence des équipes depuis votre téléphone ou votre ordinateur.</p>
              <div className="chain-actions">
                <button className="button button-brand" type="button" onClick={openDemo}>Voir la démo</button>
                <a className="text-link" href="#tableau-reseau">Explorer le tableau de bord</a>
              </div>
            </div>
            <div className="chain-hero-visual">
              <Image src="/images/blitz-chaines-hero.webp" alt="Une responsable et un chef consultent une tablette au comptoir de leur restaurant." fill sizes="(max-width: 820px) 94vw, 58vw" preload />
              <BlitzMark className="chain-hero-mark" />
            </div>
          </section>

          <NetworkDashboard />

          <section className="container chain-details" aria-labelledby="chain-details-title">
            <h2 id="chain-details-title">Les chiffres utiles pour chaque service.</h2>
            <div className="chain-detail-layout">
              <div className="chain-detail-photo">
                <Image src="/images/blitz-inventaire.webp" alt="Des ingrédients sont pesés en cuisine avant la préparation." fill sizes="(max-width: 820px) 94vw, 42vw" />
              </div>
              <div className="chain-detail-items">
                <article>
                  <span className="chain-detail-icon"><Banknote size={22} aria-hidden="true" /></span>
                  <div><h3>Comparez les recettes</h3><p>Consultez le chiffre d’affaires et les rapports de fin de journée par restaurant. Passez du total de la chaîne au détail d’une adresse pour voir comment se déroule son service.</p></div>
                </article>
                <article>
                  <span className="chain-detail-icon"><Package size={22} aria-hidden="true" /></span>
                  <div><h3>Suivez les stocks et les pertes</h3><p>Consultez l’inventaire de chaque cuisine, comparez les quantités utilisées par produit et repérez les articles à réapprovisionner. Les pertes enregistrées vous aident à repérer où le gaspillage se concentre.</p></div>
                </article>
                <article>
                  <span className="chain-detail-icon"><Clock3 size={22} aria-hidden="true" /></span>
                  <div><h3>Vérifiez la présence des équipes</h3><p>Consultez les heures d’arrivée, de départ et la présence par établissement. Comparez les pointages à l’effectif prévu pour repérer les adresses où il manque du personnel pendant le service.</p></div>
                </article>
              </div>
            </div>
          </section>

          <section className="container chain-close" aria-labelledby="chain-close-title">
            <div><h2 id="chain-close-title">Pilotez toutes vos adresses.</h2><p>Découvrez la formule Réseau et retrouvez vos restaurants dans le même espace BlitzPOS.</p></div>
            <a className="button button-brand" href="/tarifs/">Voir les formules</a>
          </section>
        </div>
      )}
    </SiteFrame>
  );
}
