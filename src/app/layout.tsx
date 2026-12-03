import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  description:
    "Portfolio de HERIMANANTSOA Manitriniaina Christian, Responsable système et DevOps, développeur, chef de projet confirmé.",
  title: "HERIMANANTSOA Manitriniaina Christian, Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
