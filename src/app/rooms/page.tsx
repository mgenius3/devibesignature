import type { Metadata } from "next";
import { RoomsExplorer } from "@/components/rooms/RoomsExplorer";
import { Glow } from "@/components/ui/Glow";
import { PageIntro } from "@/components/ui/PageIntro";

export const metadata: Metadata = {
  title: "Rooms",
  description: "Compare rooms at De Vibe Signature Hotel in Gbagada, Lagos, and request your dates.",
  alternates: { canonical: "/rooms" },
};

export default function RoomsPage() {
  return (
    <>
      <PageIntro title="Choose where you rest" redWord="rest">
        <p>Every room comes with the same linen, the same quiet and the same service. Pick the space you need.</p>
      </PageIntro>
      <section className="relative pb-[clamp(4.5rem,9vw,8rem)]">
        <Glow x={100} y={60} width="54rem" strength={0.55} />
        <div className="shell relative">
          <RoomsExplorer />
        </div>
      </section>
    </>
  );
}
