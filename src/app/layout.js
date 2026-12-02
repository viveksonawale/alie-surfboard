import { Fjalla_One, JetBrains_Mono, Karla } from "next/font/google";
import "./globals.css";

const fjallaOne = Fjalla_One({
  variable: "--font-fjalla",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-source",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "Alie Surfboards — Handcrafted Foam & Wooden Surfboards",
  description:
    "Premium handcrafted foam and wooden surfboards, fins, leashes, and surf essentials from Alie Surfboards.",
  appleWebApp: {
    title: "Alie Surfboards",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fjallaOne.variable} ${karla.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background-full text-text-primary font-sans selection:bg-surf-teal-300/40 selection:text-ocean-950">
        {children}
      </body>
    </html>
  );
}
