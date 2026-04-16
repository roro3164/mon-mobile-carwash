import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mobile CarWash",
  description: "Lavage auto à domicile — Var & Alpes-Maritimes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full">
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
