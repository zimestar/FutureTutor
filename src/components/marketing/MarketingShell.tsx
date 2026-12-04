import { Header } from "@/components/marketing/Header";
import { Footer } from "@/components/marketing/Footer";
import { PublicTabBar } from "@/components/app/PublicTabBar";
import { WelcomeChat } from "@/components/marketing/WelcomeChat";

/** PROMO1 — `banner` renders above the header (a SiteBanner for a placement). */
export function MarketingShell({ children, banner }: { children: React.ReactNode; banner?: React.ReactNode }) {
  return (
    <>
      {banner}
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <PublicTabBar />
      <WelcomeChat />
    </>
  );
}
