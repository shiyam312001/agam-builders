import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Agam Builders | Civil Contractors, Architects & Interior Designers",
  description:
    "Agam Builders — trusted civil contractors, builders, architects and interior designers in Palacode, Dharmapuri, Tamil Nadu. Call 7010223430.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
