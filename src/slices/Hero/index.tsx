
"use client";

import { Content } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";
import { motion } from "framer-motion";
import Button from "@/components/ui/button";

export type HeroProps = {
  slice: Content.HeroSlice;
};

export default function Hero({ slice }: HeroProps) {
  const ease = [0.19, 1, 0.22, 1] as const;

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative isolate flex min-h-[45dvh] w-full items-center overflow-hidden bg-neutral-950"
    >
      {/* Full-width background image */}
      {slice.primary.image?.url && (
        <PrismicNextImage
          field={slice.primary.image}
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover"
        />
      )}

      {/* Dark overlay, strongest on the left */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/55 to-black/10" />

      {/* Subtle overall contrast */}
      <div className="absolute inset-0 -z-10 bg-black/10" />

      {/* Hero content */}
      <div className="relative z-10 w-full px-6 py-14 sm:px-12 lg:px-16 xl:px-24">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
          >
            {/* Eyebrow */}
            <div className="mb-5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/75">
                Technology & Innovation
              </span>
            </div>

            {/* Heading */}
            <div className="text-[clamp(2.5rem,4.5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-white [&_p]:mb-0">
              <PrismicRichText field={slice.primary.heading} />
            </div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="mt-5 max-w-lg text-base leading-relaxed text-white/80 md:text-lg [&_p]:mb-0"
            >
              <PrismicRichText field={slice.primary.body} />
            </motion.div>

            {/* CTA buttons */}
            {slice.variation === "default" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4, ease }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                {slice.primary.button_group.map((item, index) => (
                  <PrismicNextLink
                    key={index}
                    field={item.button_link}
                  >
                    <Button
                      variant="outline"
                      className="rounded-none border-white bg-white px-8 py-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-950 transition-colors duration-300 hover:border-[#034966] hover:bg-[#034966] hover:text-white"
                    >
                      {item.button_label}
                    </Button>
                  </PrismicNextLink>
                ))}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
