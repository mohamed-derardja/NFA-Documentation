import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
  variable: "--font-tajawal",
});

export const metadata: Metadata = {
  title: "SEHATAK - NFA Epsilon Eliminator",
  description: "NFA Epsilon Eliminator tool by SEHATAK",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${tajawal.variable} font-sans antialiased text-sehatak-text bg-sehatak-bg`}>
        {children}
      </body>
    </html>
  );
}
