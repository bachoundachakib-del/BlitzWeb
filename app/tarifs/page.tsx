import type { Metadata } from "next";
import { CommercePage } from "../commerce-page";

export const metadata: Metadata = {
  title: "Tarifs et abonnements mensuels | BlitzPOS",
  description: "Comparez les formules mensuelles Comptoir, Salle & cuisine, Croissance et Réseau pour les restaurants.",
  alternates: { canonical: "/tarifs/" },
};

export default function PricingPage() {
  return <CommercePage page="tarifs" />;
}
