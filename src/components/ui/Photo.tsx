import Image from "next/image";
import { getPhoto, type PhotoKey } from "@/content/photos";

export type PhotoTone = "room" | "deep" | "dim" | "mono";

/** Fills its parent box. Give the wrapper a size or aspect ratio through className. */
export function Photo({
  photo,
  sizes,
  className = "",
  tone = "room",
  position,
  eager = false,
  decorative = false,
}: {
  photo: PhotoKey;
  sizes: string;
  className?: string;
  /** "mono" turns off-palette colours, such as blue furniture, into red and black. */
  tone?: PhotoTone;
  position?: string;
  eager?: boolean;
  /** Use when nearby text already says what the photo shows. */
  decorative?: boolean;
}) {
  const { src, alt } = getPhoto(photo);
  return (
    <div className={`photo ${className}`} data-tone={tone}>
      <Image
        src={src}
        alt={decorative ? "" : alt}
        fill
        sizes={sizes}
        placeholder="blur"
        className="object-cover"
        style={position ? { objectPosition: position } : undefined}
        {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
      />
    </div>
  );
}
