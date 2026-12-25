import Link from "next/link";
import { Glow } from "@/components/ui/Glow";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center">
      <Glow x={50} y={40} width="70rem" height="44rem" strength={0.85} />
      <div className="shell relative pt-24 text-center">
        <h1 className="title-xl">
          This door is <span className="signed">closed</span>
        </h1>
        <p className="mx-auto mt-8 max-w-md text-lg text-[#dcd9df]">
          The page you asked for does not exist, or it has moved.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-red">
            Go to the home page
          </Link>
          <Link href="/rooms" className="btn btn-dark">
            See the rooms
          </Link>
        </div>
      </div>
    </section>
  );
}
