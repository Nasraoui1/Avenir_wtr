import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "AVENIR — Banque Digitale",
  description: "L'Alliance de Valeurs Économiques et Nationales Investies Responsablement. Votre banque digitale sécurisée.",
  keywords: "banque, fintech, AVENIR, investissement, épargne, virements",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}


