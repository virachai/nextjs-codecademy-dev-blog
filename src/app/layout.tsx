import "./globals.css";
import Footer from "@/components/Footer/Footer";
import Nav from "@/components/Nav/Nav";
import UrlBar from "@/components/UrlBar/UrlBar";
import { inter } from "./fonts"; // Import Inter font
import Script from "next/script";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>Codecademy &lt;Dev&gt; Blog</title>
        <meta
          property="description"
          content="A portal for Codecademy thoughts"
        />
      </head>
      <body className={`${inter.variable} nunito antialiased`}>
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
