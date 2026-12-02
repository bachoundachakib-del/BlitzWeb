import type { Metadata } from "next";
import { ChainsPage } from "../chains-page";
import { chainsHref } from "../offerings";
import "./chains.css";

export const metadata: Metadata = {
  title: "Chaînes de restauration | BlitzPOS",
  description: "Pilotez vos restaurants dans plusieurs villes depuis BlitzPOS. Comparez les recettes, les stocks, le gaspillage et la présence des équipes par adresse.",
  alternates: { canonical: chainsHref },
};

export default function RestaurantChainsPage() {
  return <ChainsPage />;
}
