
"use client";

import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps, PrismicRichText } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";
import { motion } from "framer-motion";

export type PartnersCarouselProps =
  SliceComponentProps<Content.PartnersCarouselSlice>;

type PartnerItem =
  Content.PartnersCarouselSlice["primary"]["partners_carousel"][number];

const PartnersCarousel: FC<PartnersCarouselProps> = ({ slice }) => {
  const items = slice.primary.partners_carousel ?? [];

  const midpoint = Math.ceil(items.length / 2);
  const firstRow = items.slice(0, midpoint);
  const secondRow = items.slice(midpoint);

  const renderTrack = (row: PartnerItem[], direction: "left" | "right") => {
    if (row.length === 0) return null;

    const PartnerGroup = ({ duplicate = false }: { duplicate?: boolean }) => (
      <div
        className="flex w-max shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16 md:gap-20 md:pr-20"
        aria-hidden={duplicate}
      >
        {row.map((item, index) => (
          <PartnerCard
            key={`${duplicate ? "duplicate" : "original"}-${index}`}
            item={item}
          />
        ))}
      </div>
    );

    return (
      <div className="w-full overflow-hidden">
        <motion.div
          className="flex w-max flex-nowrap"
          initial={direction === "right" ? { x: "-50%" } : { x: 0 }}
          animate={direction === "right" ? { x: 0 } : { x: "-50%" }}
          transition={{
            duration: direction === "left" ? 45 : 50,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          }}
        >
          <PartnerGroup />
          <PartnerGroup duplicate />
        </motion.div>
      </div>
    );
  };

  return (
    <section className="w-full overflow-hidden border-y border-neutral-100 bg-white py-16 sm:py-20 md:py-24">
      <div className="flex w-full flex-col gap-12 sm:gap-14 md:gap-16">

        {/* Heading */}
        <div className="flex w-full flex-col items-center gap-4 px-5 text-center">
          <div className="h-px w-8 bg-neutral-300" />

          <div className="w-full text-sm font-medium tracking-wide text-neutral-500 sm:text-base">
            <PrismicRichText
              field={slice.primary.heading}
              components={{
                paragraph: ({ children }) => (
                  <p className="leading-relaxed">{children}</p>
                ),
              }}
            />
          </div>
        </div>

        {/* Partner Marquees */}
        <div className="relative flex w-full flex-col gap-10">
          {/* Subtle edge fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-16" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-16" />

          {/* First row: Right to Left */}
          {renderTrack(firstRow, "left")}

          {/* Second row: Left to Right */}
          {renderTrack(secondRow, "right")}
        </div>
      </div>
    </section>
  );
};

const PartnerCard = ({ item }: { item: PartnerItem }) => {
  const image = item.partner_img;

  if (!isFilled.image(image)) return null;

  return (
    <div className="group flex min-h-14 shrink-0 items-center gap-4 whitespace-nowrap sm:gap-5 md:gap-6">
      <div className="relative h-10 w-10 shrink-0 sm:h-12 sm:w-12 md:h-14 md:w-14">
        <PrismicNextImage
          field={image}
          fill
          sizes="56px"
          className="object-contain opacity-50 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0"
        />
      </div>

      <div className="flex items-center text-base font-light tracking-tight text-neutral-400 transition-colors duration-500 group-hover:text-black sm:text-lg md:text-xl lg:text-2xl">
        <PrismicRichText
          field={item.partner_heading}
          components={{
            paragraph: ({ children }) => (
              <p className="whitespace-nowrap leading-normal">{children}</p>
            ),
          }}
        />
      </div>
    </div>
  );
};

export default PartnersCarousel;
