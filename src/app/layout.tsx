import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.scss";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-body",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FocusLine — фототехника и студийное оборудование",
  description: "Интернет-магазин фотоаппаратов, веб-камер, освещения, фонов и штативов.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${manrope.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
