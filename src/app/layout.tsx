import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "100 Atividades Sem Telas — Diversão Real para Crianças Felizes",
  description:
    "100 atividades práticas e divertidas para crianças se distraírem longe das telas. Feito para pais e mães que querem mais presença e menos telas. Garanta por R$ 27 no Pix.",
  keywords: [
    "atividades sem telas",
    "crianças",
    "pais e mães",
    "educação infantil",
    "brincar sem tela",
  ],
  authors: [{ name: "100 Atividades Sem Telas" }],
  openGraph: {
    title: "100 Atividades Sem Telas — Diversão Real para Crianças Felizes",
    description:
      "100 atividades práticas e divertidas para crianças longe das telas. Garanta por R$ 27 no Pix.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FFB6C1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${fredoka.variable} ${nunito.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
