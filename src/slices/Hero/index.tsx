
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

      {/* Image overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/55 to-black/15" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

      {/* Hero content */}
      <div className="relative z-10 w-full px-6 py-16 sm:px-12 lg:px-16 xl:px-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
          >
            {/* Eyebrow */}
            <div className="mb-6">
              <span className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-white/75 sm:text-xs">
                <span className="h-px w-7 bg-[#034966]" />
                Technology & Innovation
              </span>
            </div>

            {/* Heading */}
            <div className="max-w-3xl text-[clamp(2.5rem,5.2vw,5rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-white [&_p]:mb-0 [&_strong]:font-bold">
              <PrismicRichText field={slice.primary.heading} />
            </div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.18, ease }}
              className="mt-6 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8 md:text-lg [&_p]:mb-0"
            >
              <PrismicRichText field={slice.primary.body} />
            </motion.div>

            {/* CTA buttons */}
            {slice.variation === "default" && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.35, ease }}
                className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
              >
                {slice.primary.button_group.map((item, index) => (
                  <PrismicNextLink
                    key={index}
                    field={item.button_link}
                  >
                    <Button
                      variant="outline"
                      className="rounded-none border border-white bg-white px-7 py-5 text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-950 transition-all duration-300 hover:border-[#034966] hover:bg-[#034966] hover:text-white sm:px-9 sm:text-[11px]"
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
