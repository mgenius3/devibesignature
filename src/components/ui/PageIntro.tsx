import type { ReactNode } from "react";
import { Glow } from "./Glow";
import { Headline } from "./Headline";

export function PageIntro({ title, redWord, children }: { title: string; redWord: string; children?: ReactNode }) {
  return (
    <section className="relative pt-36 pb-12 md:pt-44 md:pb-16">
      <Glow x={50} y={-6} width="84rem" height="44rem" strength={0.85} />
      <div className="shell relative">
        <h1 className="title-xl max-w-[24ch]">
          <Headline title={title} redWord={redWord} />
        </h1>
        {children ? <div className="mt-8 max-w-2xl text-lg text-mist">{children}</div> : null}
      </div>
    </section>
  );
}
