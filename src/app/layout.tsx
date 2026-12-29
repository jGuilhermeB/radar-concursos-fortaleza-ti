import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RadarConcursos Fortaleza · TI | Editais, Isenções e Cargos",
  description:
    "Radar de concursos públicos com provas em Fortaleza (CE) para Nível Médio/Técnico e Superior em TI, com Central de Isenções, links oficiais de editais e arquitetura SOLID.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-[#f8fafc] text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
