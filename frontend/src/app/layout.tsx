import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "../context/AuthContext";

export const metadata: Metadata = {
  title: "Rawan.af – Buy & Sell Cars in Afghanistan",
  description: "Afghanistan's largest online car marketplace. Browse thousands of new and used vehicles across all provinces. Buy, sell, or trade cars safely and easily on Rawan.af",
  keywords: "cars Afghanistan, buy car Kabul, sell car Afghanistan, used cars, new cars, افغانستان موتر",
  openGraph: {
    title: "Rawan.af – Buy & Sell Cars in Afghanistan",
    description: "Afghanistan's largest online car marketplace.",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
