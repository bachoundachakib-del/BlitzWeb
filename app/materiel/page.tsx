import type { Metadata } from "next";
import { CommercePage } from "../commerce-page";

export const metadata: Metadata = {
  title: "Matériel de restauration | BlitzPOS",
  description: "Découvrez la caisse tactile, la tablette de salle et l’écran cuisine de BlitzPOS. Préparez votre demande de devis.",
  alternates: { canonical: "/materiel/" },
};

export default function HardwarePage() {
  return <CommercePage page="materiel" />;
}
