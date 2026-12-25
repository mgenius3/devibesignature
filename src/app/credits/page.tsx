import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/ui/PageIntro";
import { photos, type Photo } from "@/content/photos";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Photographers and licences for the pictures on this site.",
  alternates: { canonical: "/credits" },
};

export default function CreditsPage() {
  return (
    <>
      <PageIntro title="Photo credits" redWord="credits">
        <p>
          Photos marked “illustrative” do not show De Vibe’s venues, food or guests. All photos are resized and
          compressed. Some are cropped, darkened or tinted red on screen.
        </p>
      </PageIntro>
      <ul className="shell grid gap-x-10 pb-28 md:grid-cols-2">
        {(Object.entries(photos) as [string, Photo][]).map(([key, photo]) => (
          <li key={key} className="flex gap-4 border-t border-line py-5">
            <Image
              src={photo.src}
              alt=""
              sizes="96px"
              className="h-16 w-24 shrink-0 rounded-md object-cover"
              placeholder="blur"
            />
            <div className="min-w-0 text-[0.9375rem]">
              <p>{photo.alt}</p>
              <p className="mt-1 text-mist">
                <a href={photo.authorUrl} className="link">
                  {photo.author}
                </a>{" "}
                on{" "}
                <a href={photo.sourceUrl} className="link">
                  {photo.sourceName}
                </a>
                ,{" "}
                <a href={photo.licenseUrl} className="link">
                  {photo.license}
                </a>
                {photo.illustrative ? ". Illustrative" : null}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
