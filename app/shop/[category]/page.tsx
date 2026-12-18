import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { StitchProgress } from "@/components/category/StitchProgress";
import { CategoryIssue } from "@/components/category/CategoryIssue";
import { CategoryExperience } from "@/components/category/CategoryExperience";
import { ExtrasHero } from "@/components/extras/ExtrasHero";
import { BenefitsStrip } from "@/components/home/BenefitsStrip";
import { categoryConfigs, getCategory } from "@/data/categories";

export function generateStaticParams() {
  return categoryConfigs.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[category]">): Promise<Metadata> {
  const { category } = await params;
  const config = getCategory(category);
  if (!config) return { title: "Not found — DPLAY Clothing" };
  const name = config.label.charAt(0) + config.label.slice(1).toLowerCase();
  return {
    title: `${name} — DPLAY Clothing`,
    description: `Shop DPLAY ${config.noun[1]}. Find your fit, compare styles side by side and add to bag in a tap.`,
  };
}

export default async function CategoryPage({ params }: PageProps<"/shop/[category]">) {
  const { category } = await params;
  const config = getCategory(category);
  if (!config) notFound();

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <StitchProgress />
        {/* Alternative hero: <CategoryFilm slug={config.slug} /> from components/category/CategoryFilm */}
        {config.hero === "orbit" ? <ExtrasHero slug={config.slug} /> : <CategoryIssue slug={config.slug} />}
        <CategoryExperience slug={config.slug} />
        <BenefitsStrip />
      </main>
    </>
  );
}
