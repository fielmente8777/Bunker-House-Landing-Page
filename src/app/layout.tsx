import type { Metadata } from "next";

import Footer from "@/components/footer/Footer";
import { montserrat } from "@/fonts";
import "./globals.css";
import Whatsapp from "@/components/ContactButton/WhatsApp";

export const metadata: Metadata = {
  title: "Best Hotel, Resort , Cafe and Restaurant in Chopta - The Bunker House",
  description: "The Bunker House is the best resort and Hotel in Chopta. Enjoy top-notch accommodations, cafe, and restaurant in the best hotel and resort in Chopta.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.className} antialiased`}>
        {children}
        <Footer />
        <Whatsapp whatsAppNumber="9045951195" />
      </body>
    </html>
  );
}
