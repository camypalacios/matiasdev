import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevSpace — Desarrollo Web a medida | Matias Quinteros",
  description:
    "Desarrollo de webs, sistemas y tiendas online a medida. Presupuesto online instantáneo. Argentina.",
  openGraph: {
    title: "DevSpace by Matias Quinteros",
    description: "Calculá el precio de tu proyecto web en minutos.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
