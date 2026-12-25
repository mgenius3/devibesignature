import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { Glow } from "@/components/ui/Glow";
import { Star } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Book a stay",
  description: "Choose your dates and room at De Vibe Signature Hotel, Gbagada, Lagos, and send a booking request.",
  alternates: { canonical: "/booking" },
};

export default function BookingPage() {
  return (
    <section className="relative min-h-dvh pt-32 pb-24 md:pt-36">
      <Glow x={50} y={0} width="84rem" height="40rem" strength={0.7} />
      <Glow x={0} y={75} width="50rem" strength={0.4} />
      <div className="shell relative">
        <h1 className="title-lg mb-10">
          Book your <span className="signed">stay</span>
        </h1>
        <Suspense
          fallback={
            <p className="flex min-h-80 items-center justify-center gap-3 text-mist">
              <Star className="size-4 text-red-lit motion-safe:animate-spin" /> Opening your booking
            </p>
          }
        >
          <BookingFlow />
        </Suspense>
      </div>
    </section>
  );
}
