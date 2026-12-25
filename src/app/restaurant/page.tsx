import type { Metadata } from "next";
import { VenuePage } from "@/components/venue/VenuePage";

export const metadata: Metadata = {
  title: "Restaurant in Gbagada, Lagos",
  description:
    "De Vibe Restaurant in Gbagada, Lagos. Great taste, warm hospitality and an inviting room for every occasion.",
  alternates: { canonical: "/restaurant" },
};

export default function RestaurantPage() {
  return (
    <VenuePage
      content={{
        venue: "restaurant",
        title: "Every meal, a memory worth returning for",
        redWord: "memory",
        intro: "Great taste, warm hospitality and an inviting room, inspired by the energy and diversity of Lagos.",
        backdropWord: "Savour",
        hero: "diningRed",
        storyTitle: "More than a place to eat",
        story: [
          "Our restaurant was created from a passion for exceptional food, meaningful connections and memorable experiences. Great food does more than satisfy hunger: it brings people together and turns ordinary moments into something special.",
          "Whether you are sharing a meal with loved ones, meeting friends or taking a moment for yourself, relax, indulge and enjoy it.",
        ],
        storyPhoto: "diningRoom",
        storyInset: "plateJollofFish",
        storyInsetTone: "dim",
        points: [
          {
            title: "Made with care",
            text: "From carefully selected ingredients to the plate, with attention to quality, flavour and detail.",
          },
          { title: "Warm hospitality", text: "A comfortable, welcoming table that invites you to sit back and savour." },
          { title: "For every occasion", text: "A destination for connection, celebration and discovery." },
        ],
        photos: ["plateLamb", "plateJollofSkewers", "plateDessert"],
        next: [
          { venue: "hotel", href: "/rooms", photo: "roomOnyx" },
          { venue: "lounge", href: "/lounge", photo: "loungeDj" },
        ],
      }}
    />
  );
}
