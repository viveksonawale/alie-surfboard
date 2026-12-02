import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
<head><meta name="apple-mobile-web-app-title" content="Alie Surfboards" /></head>
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Alie Surfboards",
  description: "Premium Surfboard E-commerce Platform.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
