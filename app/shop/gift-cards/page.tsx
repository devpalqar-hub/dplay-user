import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { StitchProgress } from "@/components/category/StitchProgress";
import { GiftStudio } from "@/components/extras/GiftStudio";
import { BenefitsStrip } from "@/components/home/BenefitsStrip";

export const metadata: Metadata = {
  title: "Gift Cards — DPLAY Clothing",
  description: "Send a DPLAY e-gift card. Pick a design, choose any amount, add a personal message and deliver it by email.",
};

export default function GiftCardsPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <StitchProgress />
        <GiftStudio />
        <BenefitsStrip />
      </main>
    </>
  );
}
