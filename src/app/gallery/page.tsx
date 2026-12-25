import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Glow } from "@/components/ui/Glow";
import { PageIntro } from "@/components/ui/PageIntro";

export const metadata: Metadata = {
  title: "Gallery",
  description: "The mood of De Vibe Signature: rooms, dining and nights out in Gbagada, Lagos.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageIntro title="A look around" redWord="around">
        <p>The mood we are after. These photos are illustrative, and pictures of our own rooms are on the way.</p>
      </PageIntro>
      <section className="relative pb-[clamp(4.5rem,9vw,8rem)]">
        <Glow x={0} y={35} width="54rem" strength={0.5} />
        <Glow x={100} y={75} width="54rem" strength={0.5} />
        <div className="shell relative">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
