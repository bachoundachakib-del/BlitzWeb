import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://blitzpos-restaurant.civil-hake-5115.chatgpt.site"),
  title: "BlitzPOS — La caisse connectée pour les restaurants",
  description:
    "Centralisez les commandes en salle, en ligne et à emporter. Gérez votre cuisine, vos stocks et vos ventes depuis BlitzPOS.",
  openGraph: {
    title: "BlitzPOS — La caisse qui tient le rush",
    description: "La caisse, la cuisine et les commandes en ligne réunies pour la restauration.",
    locale: "fr_FR",
    type: "website",
    images: ["/images/service-au-comptoir.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
