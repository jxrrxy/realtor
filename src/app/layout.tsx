import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Салтанат — Эксперт по недвижимости в Актау",
  description:
    "Помогаю купить, продать и инвестировать в недвижимость. 100+ успешных сделок, 10 лет опыта. Индивидуальный подход и полное юридическое сопровождение.",
  keywords: [
    "риелтор",
    "недвижимость",
    "Актау",
    "Казахстан",
    "покупка квартиры",
    "продажа недвижимости",
    "инвестиции",
  ],
  openGraph: {
    title: "Салтанат — Эксперт по недвижимости в Актау",
    description:
      "Помогаю купить, продать и инвестировать в недвижимость. Индивидуальный подход и полное сопровождение сделок.",
    type: "website",
    locale: "ru_KZ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body
        className={`${jakartaSans.variable} ${playfairDisplay.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}