import "./globals.css";
import Footer from "@/components/Footer/Footer";
import Nav from "@/components/Nav/Nav";
import UrlBar from "@/components/UrlBar/UrlBar";
import { inter } from "./fonts"; // Import Inter font
import Script from "next/script";
import { Metadata } from "next"; // for layout.tsx and post/[slug]/page.tsx

// Metadata already defined globally for the entire site
export const metadata: Metadata = {
  title: "Codecademy <Dev> Blog",
  description: "A portal for Codecademy thoughts",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>{/* No need to manually set title and description */}</head>
      <body className={`${inter.variable} antialiased`}>
        <Nav />
        <div className="urlBar hidden">
          <UrlBar baseURL="http://localhost:4001" />
        </div>
        {/* Using Script component to load the scripts after interactivity */}
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"
          strategy="afterInteractive" // Load after the page begins to become interactive
        />
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"
          strategy="afterInteractive" // Same here, load after interactivity begins
        />
        {children}
        <Footer />
      </body>
    </html>
  );
}
