import type { StaticImageData } from "next/image";

import suiteNoir from "@/assets/photos/suite-noir.jpg";
import roomGrand from "@/assets/photos/room-grand.jpg";
import roomOnyx from "@/assets/photos/room-onyx.jpg";
import roomStone from "@/assets/photos/room-stone.jpg";
import roomClassic from "@/assets/photos/room-classic.jpg";
import bedLamp from "@/assets/photos/bed-lamp.jpg";
import bedReading from "@/assets/photos/bed-reading.jpg";
import bedRed from "@/assets/photos/bed-red.jpg";
import doorRed from "@/assets/photos/door-red.jpg";
import bathStone from "@/assets/photos/bath-stone.jpg";
import lobbyGlow from "@/assets/photos/lobby-glow.jpg";
import lobbyBar from "@/assets/photos/lobby-bar.jpg";
import lobbyCorner from "@/assets/photos/lobby-corner.jpg";
import diningRed from "@/assets/photos/dining-red.jpg";
import diningRoom from "@/assets/photos/dining-room.jpg";
import plateLamb from "@/assets/photos/plate-lamb.jpg";
import plateDessert from "@/assets/photos/plate-dessert.jpg";
import plateJollofFish from "@/assets/photos/plate-jollof-fish.jpg";
import plateJollofSkewers from "@/assets/photos/plate-jollof-skewers.jpg";
import loungeDj from "@/assets/photos/lounge-dj.jpg";
import loungePour from "@/assets/photos/lounge-pour.jpg";
import loungeMartini from "@/assets/photos/lounge-martini.jpg";
import loungeNegroni from "@/assets/photos/lounge-negroni.jpg";
import loungeStools from "@/assets/photos/lounge-stools.jpg";
import loungeTable from "@/assets/photos/lounge-table.jpg";
import loungeCandles from "@/assets/photos/lounge-candles.jpg";
import lagosNight from "@/assets/photos/lagos-night.jpg";
import lagosBridge from "@/assets/photos/lagos-bridge.jpg";

/**
 * Every photo on the site, with its credit. The /credits page is built from this.
 *
 * To use your own photo: add the file to src/assets/photos, point the import at
 * it, update the alt text, and set `illustrative: false`.
 */
export type GalleryGroup = "stay" | "dine" | "unwind";

export type Photo = {
  src: StaticImageData;
  alt: string;
  author: string;
  authorUrl: string;
  sourceName: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
  /** True when the photo does not show De Vibe itself. */
  illustrative: boolean;
  /** Which gallery filter it belongs to. Leave out to keep it off the gallery. */
  group?: GalleryGroup;
};

const unsplash = (
  src: StaticImageData,
  alt: string,
  author: string,
  user: string,
  id: string,
  group?: GalleryGroup,
): Photo => ({
  src,
  alt,
  author,
  authorUrl: `https://unsplash.com/@${user}`,
  sourceName: "Unsplash",
  sourceUrl: `https://unsplash.com/photos/${id}`,
  license: "Unsplash License",
  licenseUrl: "https://unsplash.com/license",
  illustrative: true,
  group,
});

export const photos = {
  suiteNoir: unsplash(suiteNoir, "Dark hotel suite with a grey bed, round table and a ring of light on the wall", "Ali Moradi", "3dartistmoradi", "vz9IbCAXHKQ", "stay"),
  roomGrand: unsplash(roomGrand, "Bedroom with glass panels, soft lamps and tall curtains", "Ali Moradi", "3dartistmoradi", "Z043ywooiNY", "stay"),
  roomOnyx: unsplash(roomOnyx, "Low bed against a dark stone and timber wall with a round lamp", "Le Quan", "mrkheu", "j6Gvemm2FnA", "stay"),
  roomStone: unsplash(roomStone, "Bed with a padded headboard and a bench under a round wall light", "Le Quan", "mrkheu", "H2NpsZJe2IA", "stay"),
  roomClassic: unsplash(roomClassic, "Calm bedroom with a grey bed and pendant lamps", "Puscas Adryan", "adryan_studio", "Dua0qvBmBtY", "stay"),
  bedLamp: unsplash(bedLamp, "Reading lamp glowing beside a bed in a dark room", "Jp Valery", "jpvalery", "F2SrBdv9swk", "stay"),
  bedReading: unsplash(bedReading, "Bedside lamp lighting white pillows in a dim hotel room", "Jp Valery", "jpvalery", "LFHHJP5TTjk", "stay"),
  bedRed: unsplash(bedRed, "Made-up bed in a room washed with red light", "Pars Sahin", "byadoniaa", "BTUJfprnNFk", "stay"),
  doorRed: unsplash(doorRed, "Closed door standing in deep red light", "Roman Denisenko", "romandempire", "vsrFYUpzGI0"),
  bathStone: unsplash(bathStone, "Bathroom with dark stone, timber and a round backlit mirror", "Puscas Adryan", "adryan_studio", "WOQ0fgmjZqo", "stay"),
  lobbyGlow: unsplash(lobbyGlow, "Dark lounge with low seats and glowing patterned wall lights", "Yanhao Fang", "alamanga", "4fSViX33tC4", "stay"),
  lobbyBar: unsplash(lobbyBar, "View through a doorway into a hotel bar lit by a chandelier", "Adrien Olichon", "adrienolichon", "f1JeYZ4B_XI", "unwind"),
  lobbyCorner: unsplash(lobbyCorner, "Wood-panelled corner with a lamp and armchairs", "Andreas Conrad", "frontrowsociety_net", "tQZTqPF1nxs", "stay"),
  diningRed: unsplash(diningRed, "Restaurant with a glowing bar, chandelier and red floor", "Vincent Yap", "chonky_films", "YxhRB1SKJpU", "dine"),
  diningRoom: unsplash(diningRoom, "Long, warm dining room with set tables", "Joseph Sung", "vonsung", "4OcwZ7SwsJI", "dine"),
  plateLamb: unsplash(plateLamb, "Slow-cooked lamb on a dark plate", "Ethan Smith", "smithy_512", "3B_Vlmcd-dY", "dine"),
  plateDessert: unsplash(plateDessert, "Dessert with ice cream and caramel on a white plate", "Brett Wharton", "brettwharton", "iwDDiUmsvhk", "dine"),
  plateJollofFish: unsplash(plateJollofFish, "Jollof rice served with grilled fish", "Keesha's Kitchen", "keeshasskitchen", "b4Ht8TQ1JGo", "dine"),
  plateJollofSkewers: unsplash(plateJollofSkewers, "Jollof rice topped with chicken skewers", "Keesha's Kitchen", "keeshasskitchen", "woC24wGXsQ8", "dine"),
  loungeDj: unsplash(loungeDj, "DJ playing under a single beam of red light", "A J.", "antoinejulien", "ZiMtckU0rug", "unwind"),
  loungePour: unsplash(loungePour, "Bartender finishing a deep red cocktail", "Doğu Tuncer", "tuncerdogu", "CyvVuIJ8YBI", "unwind"),
  loungeMartini: unsplash(loungeMartini, "Red cocktail in a coupe glass on a bar", "Allan Francis", "allanbenjaminfrancis", "rNlZFrzjexU", "unwind"),
  loungeNegroni: unsplash(loungeNegroni, "Dark red drink with ice and orange peel", "Riccardo Andolfo", "lennyphotographic", "PxWrbOmt5m4", "unwind"),
  loungeStools: unsplash(loungeStools, "Bar stools in front of a counter lit from below", "Waldemar Brandt", "waldemarbrandt67w", "Q72r8QIBvqA", "unwind"),
  loungeTable: unsplash(loungeTable, "Red-lit round table in a dim bar", "Tasha Kostyuk", "tashakostyuk", "uq9v9WJ3SNU", "unwind"),
  loungeCandles: unsplash(loungeCandles, "Candlelit tables in a dark bar", "Yanhao Fang", "alamanga", "K_mH8Pdt_lY", "unwind"),
  lagosNight: unsplash(lagosNight, "Street lights along a Lagos road at night", "Zenith Wogwugwu", "zenithy", "DIYzsdvFxQw"),
  lagosBridge: {
    src: lagosBridge,
    alt: "The Lekki–Ikoyi Link Bridge in Lagos under a sunset sky",
    author: "Ayorinde Ogundele",
    authorUrl: "https://commons.wikimedia.org/wiki/Special:Search?search=Lekki-Ikoyi+Link+Bridge+Ayorinde+Ogundele",
    sourceName: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/Category:Lekki-Ikoyi_Link_Bridge",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    illustrative: false,
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const getPhoto = (key: PhotoKey): Photo => photos[key];
