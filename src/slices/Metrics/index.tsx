
"use client";

import { FC, useState, useEffect } from "react";
import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import Carousel from "@/components/ui/carousel";
import { motion } from "framer-motion";

export type MetricProps = SliceComponentProps<Content.ContentSlice>;

const Metric: FC<MetricProps> = ({ slice }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, []);



  const carouselImages = (slice.primary.gallery_img ?? []).flatMap(
    (item, index) => {
      const image = item.gal_img;

      if (!isFilled.image(image) || typeof image.url !== "string") {
        return [];
      }

      return [
        {
          url: image.url,
          alt: image.alt || `Portfolio image ${index + 1}`,
          title: item.title ?? undefined,
          description: item.description ?? undefined,
          ctaLabel: item.cta_label ?? undefined,
          ctaLink: isFilled.link(item.cta_link)
            ? item.cta_link
            : undefined,
        },
      ];
    }
  );



  return (
    <section className="relative h-[45vh] w-full overflow-visible bg-[#f8f9fa]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={!isLoading ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="relative h-full w-full overflow-visible"
      >
        <div className="relative h-full w-full overflow-visible bg-white">
          {!isLoading && <Carousel images={carouselImages} />}
        </div>
      </motion.div>
    </section>
  );
};

export default Metric;
