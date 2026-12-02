"use client";

import { TypeAnimation } from "react-type-animation";

export const TitleAnimation = () => {
  return (
    <h1 className="md:text-6xl text-4xl md:text-start text-center leading-tight">
      <span className="bg-linear-to-r from-primary-start to-primary-end bg-clip-text text-transparent font-bold">
        Olá, eu sou{" "}
      </span>
      <span className="sr-only">Bruno, FullStack Developer, SEO Analyst</span>
      <br />

      <TypeAnimation
        sequence={[
          "Bruno",
          1500,
          "FullStack Developer",
          1500,
          "SEO Analyst",
          1500,
        ]}
        preRenderFirstString
        wrapper="span"
        repeat={Infinity}
        className="font-secondary sm:text-5xl text-3xl inline-block min-h-[1.2em]"
      />
    </h1>
  );
};
