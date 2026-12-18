import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { ShopHero } from "@/components/shop/ShopHero";
import { ShopBrowser } from "@/components/shop/ShopBrowser";
import { BenefitsStrip } from "@/components/home/BenefitsStrip";

export const metadata: Metadata = {
  title: "Shop — DPLAY Clothing",
  description: "Shop every DPLAY piece: tees, hoodies, shirts, bottoms and accessories. Filter by size, colour and price.",
};

export default function ShopPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <ShopHero />
        <ShopBrowser />
        <BenefitsStrip />
      </main>
    </>
  );
}
