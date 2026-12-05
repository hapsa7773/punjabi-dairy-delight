
import type { Metadata } from "next";
import Loader from "@/components/Loader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Punjab Dairy Delight",
  description: "Punjab Dairy Delight - Premium Dairy Products",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Loader />
        {children}
      </body>
    </html>
  );
}
