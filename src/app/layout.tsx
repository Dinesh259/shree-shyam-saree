import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google"; // Import Google Fonts
import "./globals.css";
import ChatWidget from "@/components/ChatWidget";
import { CartProvider } from "@/context/CartContext";
import CartSidebar from "@/components/CartSidebar";
import Footer from "@/components/Footer"

// Configure the fonts
const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair", // Create a CSS variable
  display: "swap",
});

const lato = Lato({ 
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shree Shyam Saree | Exclusive Ethnic Wear",
  description: "Premium collection of Banarasi, Cotton, and Silk Sarees.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body className="font-sans antialiased bg-stone-50 text-stone-900">
        <CartProvider>
          {children}
          <Footer />
          <CartSidebar />
          <ChatWidget />
        </CartProvider>
      </body>
    </html>
  );
}
