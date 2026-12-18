import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { ProductHero } from "@/components/product/ProductHero";
import { ProductStory } from "@/components/product/ProductStory";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { Marquee } from "@/components/ui/Marquee";
import { BenefitsStrip } from "@/components/home/BenefitsStrip";
import { catalog, getProduct, getRelated } from "@/data/catalog";
import { img } from "@/lib/images";

export function generateStaticParams() {
  return catalog.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found — DPLAY Clothing" };
  return {
    title: `${product.name} — DPLAY Clothing`,
    description: product.description,
    openGraph: { title: `${product.name} — DPLAY`, description: product.tagline, images: [img(product.image, 1200)] },
  };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.gallery.map((v) => img(v.src, 1200)),
    brand: { "@type": "Brand", name: "DPLAY" },
    offers: { "@type": "Offer", priceCurrency: "INR", price: product.price, availability: "https://schema.org/InStock" },
  };

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="pb-20 lg:pb-0">
        <nav aria-label="Breadcrumb" className="mx-auto max-w-[1600px] bg-[#f4f4f4] px-5 pt-5 font-mono text-[11px] font-bold uppercase tracking-wider lg:px-10">
          <ol className="flex flex-wrap items-center gap-2 text-black/60">
            <li>
              <Link href="/" className="hover:text-black">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/new-drops" className="hover:text-black">
                New Drops
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-black">
              {product.name}
            </li>
          </ol>
        </nav>

        <ProductHero product={product} />
        <Marquee
          words={[product.name, product.drop, "LIMITED QUANTITIES", "NOT MADE TO BLEND IN"]}
          className="bg-ink py-3 font-display text-[22px] uppercase tracking-wide text-white lg:text-[28px]"
        />
        <ProductStory product={product} />
        <RelatedProducts products={getRelated(product)} />
        <BenefitsStrip />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
