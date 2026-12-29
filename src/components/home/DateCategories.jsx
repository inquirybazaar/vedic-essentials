
"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { ArrowUpRight } from "lucide-react";

import "swiper/css";
import Link from "next/link";

const categories = [
    {
        name: "Ajwa",
        subtitle: "Premium quality dates",
        image: "/products/Ajwa-Dates.webp",
    },
    {
        name: "Chocolate",
        subtitle: "Delicious chocolate dates",
        image: "/products/coco-dates.webp",
    },
    {
        name: "Seedless",
        subtitle: "Stone already out",
        image: "/products/seedless-dates.webp",
    },
    {
        name: "Zahidi",
        subtitle: "No preservatives",
        image: "/products/zahidi.webp",
    },
    {
        name: "Arabian",
        subtitle: "Premium Arabian dates",
        image: "/products/arabian-dates.webp",
    },
    {
        name: "Kimia",
        subtitle: "Naturally sweet dates",
        image: "/products/Kimia-Gold.webp",
    },
    {
        name: "Medjoul",
        subtitle: "Large and delicious",
        image: "/products/Medjoul-Dates.webp",
    },
    {
        name: "Fard",
        subtitle: "From the UAE",
        image: "/products/fard.webp",
    },
    {
        name: "Safawi",
        subtitle: "Rich and naturally sweet",
        image: "/products/Safawi-Dates.webp",
    },
    {
        name: "Noor",
        subtitle: "No added sugar",
        image: "/products/noor-dates.webp",
    },
];

export default function DateCategories() {
    const swiperRef = useRef(null);

    const pauseSlider = () => {
        swiperRef.current?.autoplay?.pause();
    };

    const resumeSlider = () => {
        swiperRef.current?.autoplay?.resume();
    };

    return (
        <section className="relative overflow-hidden bg-[#e2e9cf] pt-8 sm:pt-12 lg:pt-14">

            {/* Main container */}
            <div className="mx-auto max-w-[1800px]">

                {/* Heading section */}
                <div className="mb-8 flex flex-col justify-between gap-5 px-5 sm:mb-12 sm:flex-row sm:items-center sm:px-10 lg:px-16">
                    <div>
                        <h2 className="text-5xl font-bold leading-[0.95] tracking-tight text-[#153a30] sm:text-7xl lg:text-[110px]">
                            Sweet tooth?
                        </h2>
                    </div>

                    <div className="flex flex-col items-start gap-4 sm:items-start">
                        <p className="text-xs leading-relaxed text-[#153a30] sm:text-sm lg:text-base">
                            Ten favourites on two shelves.
                            <br />
                            Discover our premium dates collection.
                        </p>

                        <a
                            href="/our-products"
                            className="group inline-flex items-center gap-3 rounded-md bg-[#153a30] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#a4863b] sm:text-base"
                        >
                            Shop all dates

                            <ArrowUpRight
                                size={18}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </a>
                    </div>
                </div>

                {/* Product slider */}
                <div
                    onMouseEnter={pauseSlider}
                    onMouseLeave={resumeSlider}
                    className="relative"
                >
                    <Swiper
                        modules={[Autoplay]}
                        onSwiper={(swiper) => {
                            swiperRef.current = swiper;
                        }}
                        loop
                        speed={6000}
                        slidesPerView={2}
                        spaceBetween={0}
                        autoplay={{
                            delay: 0,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: false,
                        }}
                        breakpoints={{
                            480: { slidesPerView: 3 },
                            768: { slidesPerView: 4 },
                            1024: { slidesPerView: 5 },
                            1280: { slidesPerView: 6 },
                        }}
                        className="date-swiper!"
                    >
                        {categories.map((category, index) => (
                            <SwiperSlide key={category.name}>
                                <Link
                                    href="/our-products"
                                    className="group block h-full"
                                >
                                    <div className="relative flex h-[240px] items-end justify-center px-3 pb-0 sm:h-[310px] sm:px-4 lg:h-[280px] lg:px-5">
                                        <img
                                            src={category.image}
                                            alt={`${category.name} Dates`}
                                            loading={index < 6 ? "eager" : "lazy"}
                                            draggable="false"
                                            className="h-full w-full object-contain object-bottom drop-shadow-[0_12px_12px_rgba(0,0,0,0.13)] transition-transform duration-500 ease-out group-hover:-translate-y-3 group-hover:scale-105"
                                        />
                                    </div>

                                    <div className="flex min-h-[100px] flex-col items-center justify-center border-r border-white/10 bg-[#153a30] px-2 py-4 text-center transition-colors duration-300 group-hover:bg-[#214b3d] sm:min-h-[115px] sm:py-5">
                                        <h3 className="text-lg font-bold capitalize text-[#f7f5e9] sm:text-xl lg:text-2xl">
                                            {category.name}
                                        </h3>

                                        <p className="mt-1.5 text-[11px] text-[#e2e9cf] sm:text-sm">
                                            {category.subtitle}
                                        </p>
                                    </div>
                                </Link>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

            </div>

        </section>
    );
}
