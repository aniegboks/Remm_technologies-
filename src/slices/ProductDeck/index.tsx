
import { FC } from "react";
import { Content } from "@prismicio/client";
import {
	PrismicRichText,
	SliceComponentProps,
} from "@prismicio/react";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";
import { isFilled } from "@prismicio/client";

export type ProductDeckProps =
	SliceComponentProps<Content.ProductDeckSlice>;

const ProductDeck: FC<ProductDeckProps> = ({ slice }) => {
	const { primary } = slice;

	return (
		<section
			data-slice-type={slice.slice_type}
			data-slice-variation={slice.variation}
			className="w-full bg-white px-6 py-16 md:px-10 md:py-24"
		>
			<div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">

				{/* Heading */}
				<div className="max-w-4xl">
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

				{/* Paragraph */}
				<div className="mt-5 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
					<PrismicRichText field={primary.product_paragraph} />
				</div>

				{/* Product Images */}
				{primary.product_deck_image?.length > 0 && (
					<div className="mt-12 flex w-full flex-wrap items-center justify-center gap-6 md:gap-8">
						{primary.product_deck_image.map((item, index) => (
							item.product_deck_image_display?.url && (
								<div
									key={index}
									className="flex w-full max-w-sm items-center justify-center"
								>
									<PrismicNextImage
										field={item.product_deck_image_display}
										className="h-auto max-h-[420px] w-full object-contain"
										sizes="(max-width: 768px) 100vw, 384px"
									/>
								</div>
							)
						))}
					</div>
				)}

				{/* Buttons */}
				{primary.product_button?.length > 0 && (
					<div className="mt-10 flex flex-wrap items-center justify-center gap-4">
						{primary.product_button.map((item, index) => {
							if (!item.project_label || !isFilled.link(item.project_link)) {
								return null;
							}

							return (
								<PrismicNextLink
									key={index}
									field={item.project_link}
									className="inline-flex min-h-12 items-center justify-center rounded-full border border-gray-900 bg-gray-950 px-7 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-gray-950"
								>
									{item.project_label}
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
