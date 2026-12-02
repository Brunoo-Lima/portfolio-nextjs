"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

import { differentialsList } from "@/mocks/differentialsList";
import { Reveal } from "@/utils/animation/reveal";

import { Slider } from "./slider/Slider";

const Globe = dynamic(() => import("./globe/Globe"), {
  ssr: false,
  loading: () => <div className="mx-auto aspect-square w-full max-w-150" />,
});

export const DifferentialWrapper = () => {
  const [slideOrder, setSlideOrder] = useState<number[]>(() =>
    differentialsList.map((_, index) => index),
  );

  const activeSlide = differentialsList[slideOrder[1]];

  return (
    <section className="container mx-auto py-24">
      <div className="grid grid-cols-1 items-center justify-items-center gap-10 min-[1200px]:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] min-[1200px]:gap-12">
        <Reveal direction="none" delay={0.2}>
          <Globe data={activeSlide.visual} />
        </Reveal>

        <Reveal direction="bottom" delay={0.3}>
          <Slider slideOrder={slideOrder} setSlideOrder={setSlideOrder} />
        </Reveal>
      </div>
    </section>
  );
};
