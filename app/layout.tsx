import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ola Khammassi | AI Video Creator",
  description: "Portfolio d’Ola Khammassi, créatrice de vidéos IA et de contenu visuel.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
