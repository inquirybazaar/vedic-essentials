
"use client";

import { motion } from "framer-motion";
import { ShoppingCart, ArrowUpRight, Phone, Mail } from "lucide-react";
import Link from "next/link";

const products = [
    {
        name: "Ajwa Dates",
        image: "/products/Ajwa-Dates.webp",
    },
    {
        name: "Kimia Premium",
        image: "/products/Kimia-Premium.webp",
    },
    {
        name: "Kimia Gold",
        image: "/products/Kimia-Gold.webp",
    },
    {
        name: "Medjoul Dates",
        image: "/products/Medjoul-Dates.webp",
    },
    {
        name: "Safawi Dates",
        image: "/products/Safawi-Dates.webp",
    },
    {
        name: "Mabroom Dates",
        image: "/products/Mabroom-Dates.webp",
    },
];

export default function ProductShowcase() {
    return (
        <section className="w-full overflow-hidden bg-white py-12 sm:py-15 border-y border-[#E8DDBD]">

            <div className="mx-auto grid max-w-[1450px] grid-cols-1 items-center gap-10 px-5 sm:px-10 lg:grid-cols-[0.85fr_1.7fr] lg:gap-14 lg:px-16">

                {/* LEFT BRAND PANEL */}
                <motion.div
                    initial={{ opacity: 0, x: -25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="flex flex-col items-center justify-center text-center lg:items-start lg:text-left"
                >

                    {/* BRAND LOGO */}
                    <div className="flex w-full max-w-[390px] items-center justify-center lg:justify-start">

                        <img
                            src="/logo.webp"
                            alt="Vedic Essentials"
                            className="h-auto w-full object-contain"
                        />

                    </div>


                    {/* DECORATIVE LINE */}
                    <div className="mb-6 flex items-center gap-3">

                        <span className="h-px w-12 bg-[#B4933E]" />

                        <span className="text-[9px] font-semibold uppercase tracking-[2px] text-[#A4863B]">
                            Premium Natural Products
                        </span>

                    </div>


                    {/* CONTACT BUTTON */}
                    <Link
                        href="/contact-us"
                        className="group inline-flex items-center gap-3 rounded-full bg-[#A45D30] px-6 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#193D30] hover:shadow-lg"
                    >
                        <Phone size={15} />

                        Contact Us

                        <ArrowUpRight
                            size={15}
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </Link>


                    {/* CONTACT DETAILS */}
                    <div className="mt-8 flex flex-col items-center gap-4 lg:items-start">

                        <a
                            href="tel:+918750501570"
                            className="flex items-center gap-3 text-sm text-[#55554D] transition-colors hover:text-[#A4863B]"
                        >
                            <span className="grid size-9 place-items-center rounded-full bg-[#F6F3E9] text-[#A4863B]">
                                <Phone size={15} />
                            </span>

                            +91 87505 01570
                        </a>


                        <a
                            href="mailto:vedicessentials.sales@gmail.com"
                            className="flex items-center gap-3 text-sm text-[#55554D] transition-colors hover:text-[#A4863B]"
                        >
                            <span className="grid size-9 place-items-center rounded-full bg-[#F6F3E9] text-[#A4863B]">
                                <Mail size={15} />
                            </span>

                            vedicessentials.sales@gmail.com
                        </a>

                    </div>

                </motion.div>


                {/* RIGHT PRODUCT GRID */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-8">

                    {products.map((product, index) => (

                        <motion.div
                            key={product.name}
                            initial={{
                                opacity: 0,
                                y: 25,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            viewport={{
                                once: true,
                                amount: 0.15,
                            }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.08,
                            }}
                            className="group flex min-w-0 flex-col items-center"
                        >

                            {/* PRODUCT IMAGE */}
                            <a
                                href="/our-products"
                                aria-label={`View ${product.name}`}
                                className="relative flex aspect-[1.15/1] w-full items-center justify-center overflow-hidden border border-[#E8DDBD] bg-[#FAF9F5] p-3 sm:p-4"
                            >

                                <img
                                    src={product.image}
                                    alt={product.name}
                                    loading="lazy"
                                    draggable="false"
                                    className="size-full object-contain transition-transform duration-700 ease-out group-hover:scale-110"
                                />

                                {/* Hover Arrow */}
                                <span className="absolute right-2 top-2 grid size-7 -translate-y-2 place-items-center rounded-full bg-white text-[#A45D30] opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                    <ArrowUpRight size={15} />
                                </span>

                            </a>


                            {/* PRODUCT NAME */}
                            <h3 className="mt-3 text-center text-xs font-semibold text-[#292719] transition-colors duration-300 group-hover:text-[#A45D30] sm:text-sm">
                                {product.name}
                            </h3>


                            {/* BUY BUTTON */}
                            <a
                                href="/our-products"
                                className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#A45D30] px-4 py-2 text-[10px] font-semibold text-white transition-all duration-300 hover:bg-[#193D30] hover:shadow-md"
                            >

                                <ShoppingCart size={12} />

                                Buy Now

                            </a>

                        </motion.div>

                    ))}

                </div>

            </div>

        </section>
    );
}
