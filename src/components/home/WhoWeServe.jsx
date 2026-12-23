
"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import "swiper/css";
import Link from "next/link";
import { Autoplay } from "swiper/modules";

const audiences = [
    {
        number: "01",
        category: "RETAIL",
        title: "Retailers & distributors",
        description:
            "Build a dependable assortment with products suited to your customers and sales channels.",
        image: "/industry/1.webp",
        tag: "Retail Partners",
    },
    {
        number: "02",
        category: "HORECA",
        title: "Hotels & food service",
        description:
            "Ingredient solutions for hotels, restaurants, caterers and institutional kitchens.",
        image: "/industry/2.webp",
        tag: "Food Service",
    },
    {
        number: "03",
        category: "BAKERY",
        title: "Bakeries & cloud kitchens",
        description:
            "Versatile nuts, dried fruits and toppings for recipes, production and menu innovation.",
        image: "/industry/3.webp",
        tag: "Bakery Solutions",
    },
    {
        number: "04",
        category: "MANUFACTURING",
        title: "Food manufacturers",
        description:
            "Ingredient sourcing for product development and repeatable production requirements.",
        image: "/industry/4.webp",
        tag: "Bulk Ingredients",
    },
    {
        number: "05",
        category: "CORPORATE",
        title: "Corporate & gifting",
        description:
            "Bulk selections for workplace pantry, wellness programmes and seasonal gifting.",
        image: "/industry/5.webp",
        tag: "Corporate Gifting",
    },
    {
        number: "06",
        category: "PRIVATE LABEL",
        title: "Brand owners",
        description:
            "Explore private-label and packaging conversations for your own product portfolio.",
        image: "/industry/6.webp",
        tag: "Private Label",
    },
];

export default function WhoWeServe() {
    const swiperRef = useRef(null);

    return (
        <section className="relative w-full overflow-hidden bg-white py-10 sm:py-12 lg:py-15">
            <div className="mx-auto max-w-[1600px]">
                {/* HEADER */}
                <div className="mb-10 flex flex-col justify-between gap-6 px-5 sm:px-10 md:flex-row md:items-end lg:px-16">

                    {/* LEFT HEADING */}
                    <div className="max-w-[570px]">

                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="mb-5 flex items-center gap-3"
                        >
                            <span className="size-2 rounded-full bg-[#A4863B]" />

                            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#A4863B]">
                                WHO WE SERVE
                            </span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="font-serif text-4xl leading-[1.08] tracking-tight text-[#193D30] sm:text-5xl lg:text-[62px]"
                        >
                            Growing together
                            <br />
                            <span className="italic">through quality.</span>
                        </motion.h2>

                    </div>


                    {/* RIGHT HEADER */}
                    <div className="flex items-end justify-between gap-6 md:max-w-[350px] md:flex-col md:items-end">

                        <p className="max-w-[300px] text-xs leading-6 text-[#77766D] md:text-right sm:text-sm">
                            From retail shelves to large-scale production,
                            we bring premium ingredients to businesses
                            across industries.
                        </p>

                        {/* NAVIGATION */}
                        <div className="flex shrink-0 gap-2">

                            <button
                                type="button"
                                onClick={() => swiperRef.current?.slidePrev()}
                                aria-label="Previous audience"
                                className="grid size-10 place-items-center rounded-full border border-[#DCDDD5] text-[#193D30] transition-all duration-300 hover:border-[#193D30] hover:bg-[#193D30] hover:text-white sm:size-11"
                            >
                                <ArrowLeft size={17} />
                            </button>

                            <button
                                type="button"
                                onClick={() => swiperRef.current?.slideNext()}
                                aria-label="Next audience"
                                className="grid size-10 place-items-center rounded-full bg-[#193D30] text-white transition-all duration-300 hover:bg-[#A4863B] sm:size-11"
                            >
                                <ArrowRight size={17} />
                            </button>

                        </div>

                    </div>

                </div>

                {/* AUDIENCE SLIDER */}
                <div className="pl-5 sm:pl-10 lg:pl-16">

                    <Swiper
                        modules={[Autoplay]}
                        onSwiper={(swiper) => { swiperRef.current = swiper; }}
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                        }}
                        loop={true}
                        slidesPerView={1.15}
                        spaceBetween={12}
                        speed={750}
                        grabCursor={true}
                        watchSlidesProgress={true}
                        breakpoints={{
                            480: {
                                slidesPerView: 1.6,
                                spaceBetween: 14,
                            },
                            640: {
                                slidesPerView: 2.1,
                                spaceBetween: 16,
                            },
                            1024: {
                                slidesPerView: 2.8,
                                spaceBetween: 18,
                            },
                            1280: {
                                slidesPerView: 3.2,
                                spaceBetween: 20,
                            },
                        }}
                        className="serve-swiper !overflow-visible"
                    >

                        {audiences.map((item, index) => (

                            <SwiperSlide
                                key={item.number}
                                className="!h-auto"
                            >

                                <motion.div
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
                                        duration: 0.55,
                                        delay: index * 0.06,
                                    }}
                                    className="group relative h-[350px] overflow-hidden rounded-xl bg-[#193D30] sm:h-[390px] lg:h-[410px]"
                                >

                                    {/* BACKGROUND IMAGE */}
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        draggable="false"
                                        loading="lazy"
                                        className="absolute inset-0 size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                                    />


                                    {/* IMAGE OVERLAY */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#102E23]/95 via-[#102E23]/35 to-black/10 transition-opacity duration-500 group-hover:from-[#102E23]/90" />


                                    {/* TOP DETAILS */}
                                    <div className="absolute left-4 right-4 top-4 flex items-center justify-between sm:left-5 sm:right-5 sm:top-5">

                                        <span className="rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[1.5px] text-white backdrop-blur-md sm:text-[9px]">
                                            {item.category}
                                        </span>

                                        <span className="grid size-9 place-items-center rounded-full bg-white text-[#193D30] transition-transform duration-500 group-hover:rotate-45">
                                            <ArrowUpRight size={17} />
                                        </span>

                                    </div>


                                    {/* BOTTOM CONTENT */}
                                    <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-6">

                                        <span className="mb-2 block text-[10px] font-semibold tracking-[2px] text-[#E5D29A]">
                                            {item.number} / 06
                                        </span>

                                        <h3 className="font-serif text-[25px] leading-[1.15] sm:text-[29px]">
                                            {item.title}
                                        </h3>

                                        <p className="mt-1 max-w-[300px] text-[11px] leading-5 text-white/75 sm:text-xs">
                                            {item.description}
                                        </p>


                                        {/* LEARN MORE */}
                                        <Link
                                            href="/contact-us"
                                            className="mt-4 inline-flex items-center gap-3 rounded-full bg-white py-2 pl-4 pr-2 text-[10px] font-bold text-[#193D30] transition-all duration-300 hover:bg-[#D5DEA1]"
                                        >
                                            Learn More

                                            <span className="grid size-8 place-items-center rounded-full bg-[#193D30] text-white transition-transform duration-300 group-hover:rotate-45">
                                                <ArrowUpRight size={15} />
                                            </span>

                                        </Link>

                                    </div>

                                </motion.div>

                            </SwiperSlide>

                        ))}

                    </Swiper>

                </div>
            </div>
        </section>
    );
}
