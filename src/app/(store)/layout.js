import { CurrencyProvider } from "@/components/shared/CurrencyProvider";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function StoreLayout({ children }) {
  return (
    <CurrencyProvider>
      <div className="flex min-h-screen flex-col bg-background-full">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </CurrencyProvider>
  );
}
