
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | Punjabi Dairy Delight",
    default: "Punjabi Dairy Delight",
  },
  description: "Punjabi Dairy Delight - Premium Dairy Products",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The Loader's inline script sets data-loader on <html> before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <body>
        <Loader />
        <Navbar />

        {children}
      <WhatsAppButton />
        <Footer />
      </body>
    </html>
  );
}
