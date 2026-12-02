"use client";

import Image from "next/image";
import { Banknote, Clock3, MapPin, Package, Scale, Users } from "lucide-react";
import { useRef, useState } from "react";
import { BlitzMark } from "./brand";
import { restaurants, type Restaurant } from "./chains-data";
import { SiteFrame } from "./landing-page";
import { useContentMotion } from "./motion";
import { formatDA } from "./offerings";

type RestaurantName = Restaurant["name"];
const allRestaurants = "Tout le réseau";
const filters = [allRestaurants, ...restaurants.map(({ name }) => name)] as const;
const emptyTotals = { sales: 0, stockAlerts: 0, wasteGrams: 0, present: 0, scheduled: 0 };
const kilograms = new Intl.NumberFormat("fr-DZ", { style: "unit", unit: "kilogram" });
const formatWeight = (grams: number) => kilograms.format(grams / 1000);
const formatPresence = (present: number, scheduled: number) => `${present} sur ${scheduled}`;

type LocationRow = { label: string; value: string; note?: string; attention?: boolean };

function LocationDetails({ restaurant }: { restaurant: Restaurant }) {
  const sections: { title: string; rows: LocationRow[] }[] = [
    {
      title: "Recettes par canal",
      rows: [
        { label: "En caisse", value: formatDA(restaurant.counterSales) },
        { label: "En ligne", value: formatDA(restaurant.onlineSales) },
      ],
    },
    {
      title: "Inventaire par produit",
      rows: restaurant.inventory.map(({ product, grams, minimum }) => ({
        label: product,
        value: formatWeight(grams),
        note: grams < minimum ? "À réapprovisionner" : "Stock suffisant",
        attention: grams < minimum,
      })),
    },
    {
      title: "Gaspillage par produit",
      rows: restaurant.waste.map(({ product, grams, reason }) => ({ label: product, value: formatWeight(grams), note: reason })),
    },
    {
      title: "Pointages du service",
      rows: restaurant.shifts.map(({ role, arrived, scheduled }) => ({
        label: role,
        value: arrived ?? "Non pointé",
        note: `Prévu à ${scheduled}`,
        attention: arrived === null,
      })),
    },
  ];

  return (
    <section className="chain-location" aria-labelledby="chain-location-title">
      <h3 id="chain-location-title"><MapPin size={19} aria-hidden="true" />{restaurant.name}</h3>
      <div className="chain-location-grid">
        {sections.map(({ title, rows }) => (
          <div className="chain-location-card" key={title}>
            <h4>{title}</h4>
            <dl>
              {rows.map(({ label, value, note, attention }) => (
                <div className="chain-location-row" key={label}>
                  <dt>{label}{note ? <span data-attention={attention || undefined}>{note}</span> : null}</dt>
                  <dd data-attention={attention || undefined}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}

function NetworkDashboard() {
  const [selected, setSelected] = useState<RestaurantName | typeof allRestaurants>(allRestaurants);
  const summaryRef = useRef<HTMLDivElement>(null);
  const selectedRestaurant = restaurants.find(({ name }) => name === selected);
  const visibleRestaurants = selectedRestaurant ? [selectedRestaurant] : restaurants;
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
    { label: "Gaspillage enregistré", value: formatWeight(totals.wasteGrams), icon: Scale },
    { label: "Équipe présente", value: formatPresence(totals.present, totals.scheduled), icon: Users },
  ];

  useContentMotion(summaryRef, selected, ".chain-metrics > div, .chain-restaurant-list > li, .chain-location-card");

  return (
    <section className="chain-dashboard" id="tableau-reseau" aria-labelledby="chain-dashboard-title">
      <div className="container">
        <div className="chain-dashboard-intro">
          <h2 id="chain-dashboard-title">Du réseau à chaque adresse.</h2>
          <p>Comparez vos restaurants, puis sélectionnez une adresse pour voir les recettes par canal, l’inventaire, les pertes et le détail des pointages. Le tableau utilise des données d’exemple.</p>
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
            {selectedRestaurant ? <LocationDetails restaurant={selectedRestaurant} /> : (
              <ul className="chain-restaurant-list" aria-label="Comparaison des restaurants">
                {restaurants.map(({ name, sales, stockAlerts, wasteGrams, present, scheduled }) => (
                  <li key={name}>
                    <h3><MapPin size={18} aria-hidden="true" />{name}</h3>
                    <dl>
                      <div><dt>Recettes du jour</dt><dd>{formatDA(sales)}</dd></div>
                      <div><dt>Articles à réapprovisionner</dt><dd>{stockAlerts}</dd></div>
                      <div><dt>Gaspillage</dt><dd>{formatWeight(wasteGrams)}</dd></div>
                      <div><dt>Équipe présente</dt><dd>{formatPresence(present, scheduled)}</dd></div>
                    </dl>
                  </li>
                ))}
              </ul>
            )}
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
