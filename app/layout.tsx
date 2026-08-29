import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "El Impostor",
  description: "El juego del impostor, con jerga argentina. Todo desde un solo celular.",
};

export const viewport: Viewport = {
  themeColor: "#0d0716",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR">
      <body className="sin-seleccion antialiased">{children}</body>
    </html>
  );
}
