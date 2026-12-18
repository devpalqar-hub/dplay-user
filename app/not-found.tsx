import Link from "next/link";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { ArrowLink } from "@/components/ui/ArrowLink";

export default function NotFound() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="grain relative isolate overflow-hidden bg-ink px-5 py-20 text-white lg:px-10 lg:py-[8vw]">
        <div className="mx-auto max-w-[1600px]">
          <p className="font-mono text-[12px] font-bold tracking-wider">{"// ERROR 404"}</p>
          <h1 className="mt-4 font-display text-[28vw] italic uppercase leading-[0.85] -skew-x-6 lg:text-[16vw]">
            <span className="text-outline block">LOST</span>
            <span className="block">THE PLOT.</span>
          </h1>
          <p className="mt-6 max-w-md font-mono text-[13px] leading-snug text-white/80">
            That page does not exist, or the piece sold out and left the building.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <ArrowLink href="/new-drops" variant="light">
              SHOP NEW DROPS
            </ArrowLink>
            <Link href="/" className="font-mono text-[12px] font-bold uppercase tracking-wider underline underline-offset-4 hover:opacity-60">
              Back home
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
