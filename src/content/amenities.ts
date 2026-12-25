/** SAMPLE CONTENT. Keep only what the hotel really offers, then set `sample: false`. */
export type Amenity = {
  name: string;
  description: string;
  icon: "wifi" | "bell" | "car" | "snowflake" | "shirt" | "shield";
  sample: boolean;
};

export const amenities: Amenity[] = [
  { name: "Fast Wi-Fi", description: "In every room and shared space.", icon: "wifi", sample: true },
  { name: "Room service", description: "From the restaurant kitchen to your door.", icon: "bell", sample: true },
  { name: "Guest parking", description: "Secure parking on site.", icon: "car", sample: true },
  { name: "Air conditioning", description: "Set your own temperature.", icon: "snowflake", sample: true },
  { name: "Laundry", description: "Same-day service on request.", icon: "shirt", sample: true },
  { name: "24-hour security", description: "Staffed through the night.", icon: "shield", sample: true },
];
