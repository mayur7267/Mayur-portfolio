"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export function HeroScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden pb-[100px] pt-[100px]">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl font-semibold text-black dark:text-white">
              Unleash the power of <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">
                Scroll Animations
              </span>
            </h1>
          </>
        }
      >
        <img
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=3840&auto=format&fit=crop"
          alt="hero"
          style={{ height: "100%", width: "100%", objectFit: "cover", objectPosition: "left top" }}
          className="mx-auto rounded-2xl"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
}
