import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VigIA - Monitoramento Inteligente",
  description: "Dashboard de monitoramento para pacientes crônicos",
  icons: {
    icon: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-50 antialiased">
        {children}
      </body>
    </html>
  );
}

