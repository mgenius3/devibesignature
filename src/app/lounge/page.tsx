import type { Metadata } from "next";
import { VenuePage } from "@/components/venue/VenuePage";

export const metadata: Metadata = {
  title: "Lounge & Bar in Gbagada, Lagos",
  description:
    "Vibing Lagos Lounge in Gbagada, Lagos. A lounge and bar built around mood lighting, rhythm and a polished edge.",
  alternates: { canonical: "/lounge" },
};

export default function LoungePage() {
  return (
    <VenuePage
      content={{
        venue: "lounge",
        title: "Where Lagos comes alive after dark",
        redWord: "alive",
        intro: "A lounge and bar built around mood lighting and rhythm: high energy, with a sophisticated edge.",
        backdropWord: "Vibes",
        hero: "loungeStools",
        heroPosition: "50% 45%",
        storyTitle: "A space that matches the pulse",
        story: [
          "Lagos is full of life. The lounge is made for the part of it that wants to be out, to unwind and to celebrate.",
          "Come for a social life that reflects your taste and celebrates your energy, with swift service that keeps the night moving.",
        ],
        storyPhoto: "loungeDj",
        storyInset: "loungePour",
        points: [
          { title: "Set the mood", text: "Deep shadow and low red light that carries the night." },
          { title: "Feel the rhythm", text: "A dynamic, electric atmosphere for going out in your own neighbourhood." },
          { title: "No inflated price", text: "Style and service that do not ask you to overpay." },
        ],
        photos: ["loungeTable", "loungeMartini", "loungeNegroni"],
        next: [
          { venue: "hotel", href: "/rooms", photo: "suiteNoir" },
          { venue: "restaurant", href: "/restaurant", photo: "diningRed" },
        ],
      }}
    />
  );
}
