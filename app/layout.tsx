import "./globals.css";
import { Cinzel } from "next/font/google";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-trajan",
});

export const metadata = {
  title: "The Gentle Habitat",
  description: "Material Intelligence. Engineered Non-Toxic Living.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cinzel.variable}>
      <body>
        <header className="site-header">
          <div className="header-inner">

            <div className="brand-wrapper">
              <a href="/">
                <img src="/logo.png" alt="Logo" className="logo" />
              </a>
              <span className="brand-name">THE GENTLE HABITAT</span>
            </div>

            <nav className="nav-links">

              <a href="/">Home</a>

              <div className="dropdown">
                <span className="dropdown-label">Interiors</span>
                <div className="dropdown-content">
                  <a href="/interiors">Turnkey Interiors</a>
                  <a href="/interiors/consulting">Consulting</a>
                </div>
              </div>

              <a href="/cleaners">Cleaners</a>
              <a href="/fabrics">Fabrics</a>
              <a href="/mattress">Mattress</a>
              <a href="/clothing">Clothing</a>
              <a href="/erv">ERV Systems</a>

            </nav>

          </div>
        </header>

        {children}
      </body>
    </html>
  );
}