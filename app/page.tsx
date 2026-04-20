import { SiteNav } from "@/components/SiteNav";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Gallery } from "@/components/Gallery";
import { CTA } from "@/components/CTA";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col">
      <SiteNav />
      <Hero />
      <Features />
      <Gallery />
      <CTA />
    </main>
  );
}
