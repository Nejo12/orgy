import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "../styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Streetshop.at - King Orgasmus Official Store",
  description: "Official streetwear shop für King Orgasmus. Bekleidung, Caps, Musik, Filme & mehr.",
  keywords: ["streetwear", "King Orgasmus", "fashion", "Austria", "street culture"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${inter.variable} ${bebas.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
