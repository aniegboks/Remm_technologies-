
import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import {
	PrismicRichText,
	SliceComponentProps,
} from "@prismicio/react";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";
import { ArrowUpRight } from "lucide-react";

export type ProductDeckProps =
	SliceComponentProps<Content.ProductDeckSlice>;

const ProductDeck: FC<ProductDeckProps> = ({ slice }) => {
	const { primary } = slice;

	return (
		<section
			data-slice-type={slice.slice_type}
			data-slice-variation={slice.variation}
			className="w-full bg-white px-5 pb-16 pt-32 sm:px-8 sm:pt-36 md:px-10 md:pb-24 md:pt-40"
		>
			<div className="mx-auto flex w-full max-w-7xl flex-col items-center text-center">

				{/* Heading */}
				<div className="w-full max-w-4xl">
					<PrismicRichText
						field={primary.product_heading}
						components={{
							heading1: ({ children }) => (
								<h2 className="font-urbanist text-3xl font-bold leading-tight tracking-tight text-gray-950 sm:text-4xl md:text-5xl">
									{children}
								</h2>
							),
							heading2: ({ children }) => (
								<h2 className="font-urbanist text-3xl font-bold leading-tight tracking-tight text-gray-950 sm:text-4xl md:text-5xl">
									{children}
								</h2>
							),
							paragraph: ({ children }) => (
								<h2 className="font-urbanist text-3xl font-bold leading-tight tracking-tight text-gray-950 sm:text-4xl md:text-5xl">
									{children}
								</h2>
							),
						}}
					/>
				</div>

				{/* Description */}
				<div className="mt-5 w-full max-w-3xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
					<PrismicRichText field={primary.product_paragraph} />
				</div>

				{/* Product Images - Single Column */}
				{primary.product_deck_image?.length > 0 && (
					<div className="mt-12 flex w-full flex-col items-center gap-10 md:mt-16 md:gap-14">
						{primary.product_deck_image.map((item, index) => {
							if (!isFilled.image(item.product_deck_image_display)) {
								return null;
							}

							return (
								<div
									key={index}
									className="flex w-full max-w-5xl items-center justify-center"
								>
									<PrismicNextImage
										field={item.product_deck_image_display}
										className="h-auto w-full object-contain"
										sizes="(max-width: 768px) 100vw, 1024px"
									/>
								</div>
							);
						})}
					</div>
				)}

				{/* Buttons */}
				{primary.product_button?.length > 0 && (
					<div className="mt-10 flex w-full flex-wrap items-center justify-center gap-4 md:mt-14">
						{primary.product_button.map((item, index) => {
							if (!item.project_label || !isFilled.link(item.project_link)) {
								return null;
							}

							return (
								<PrismicNextLink
									key={index}
									field={item.project_link}
									className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#ED3C5D] px-8 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#D72E50] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ED3C5D]"
								>
									<span>{item.project_label}</span>
									<ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
								</PrismicNextLink>
							);
						})}
					</div>
				)}

			</div>
		</section>
	);
};

export default ProductDeck;
