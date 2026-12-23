
"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Leaf,
    ShieldCheck,
    Award,
    Sprout,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const features = [
    {
        title: "Premium Quality Dates",
        description:
            "Carefully selected dates with rich taste, natural sweetness and exceptional quality.",
        image: "/products/Ajwa-Dates.webp",
        color: "#EDF1E8",
        icon: Award,
        number: "01",
    },
    {
        title: "Naturally Selected",
        description:
            "A selection of date varieties sourced with attention to freshness and natural goodness.",
        image: "/products/Kimia-Premium.webp",
        color: "#F5F0E5",
        icon: Leaf,
        number: "02",
    },
    {
        title: "Quality You Can Trust",
        description:
            "Every product reflects our commitment to quality, consistency and customer satisfaction.",
        image: "/products/Safawi-Dates.webp",
        color: "#F1E9D9",
        icon: ShieldCheck,
        number: "03",
    },
    {
        title: "A Natural Experience",
        description:
            "Bringing the goodness of premium dates to your everyday moments and special occasions.",
        image: "/products/Medjoul-Dates.webp",
        color: "#EAF0E8",
        icon: Sprout,
        number: "04",
    },
];

export default function WhyUs() {
    const swiperRef = useRef(null);
    const [active, setActive] = useState(0);

    const current = features[active];
    const CurrentIcon = current.icon;

    // Navigate to previous slide
    const prevSlide = () => {
        swiperRef.current?.slidePrev();
    };

    // Navigate to next slide
    const nextSlide = () => {
        swiperRef.current?.slideNext();
    };

    // Select a particular feature
    const selectFeature = (index) => {
        swiperRef.current?.slideToLoop(index);
        setActive(index);
    };

    return (
        <section className="relative w-full overflow-hidden bg-white py-10 md:py-12 lg:py-15">
            <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
                {/* TOP HEADING */}
                <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">

                    <div>
                        <div className="flex items-center gap-3">
                            <span className="h-px w-8 bg-[#A4863B]" />

                            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#A4863B]">
                                THE GOLDEN TREE DIFFERENCE
                            </span>
                        </div>

                        <h2 className="font-serif text-4xl leading-tight text-[#193D30] sm:text-5xl lg:text-6xl">
                            Why Choose Us?
                        </h2>
                    </div>

                    <p className="max-w-[400px] text-sm leading-6 text-[#77766D]">
                        Discover what makes Golden Tree Premium a trusted
                        choice for those who appreciate quality, natural
                        goodness and exceptional dates.
                    </p>

                </div>

                {/* MAIN CONTENT */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1.12fr]">
                    {/* LEFT FEATURED CARD */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current.number}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.45 }}
                            className="relative flex min-h-[390px] flex-col justify-between overflow-hidden p-6 sm:min-h-[430px] sm:p-9 lg:min-h-[400px]"
                            style={{
                                backgroundColor: current.color,
                            }}
                        >

                            {/* Card Content */}
                            <div className="relative z-20 max-w-[75%]">

                                <span className="text-[10px] font-bold tracking-[2px] text-[#A4863B]">
                                    WHY VEDIC ESSENTIALS / {current.number}
                                </span>

                                <h3 className="mt-5 max-w-[390px] font-serif text-3xl leading-tight text-[#193D30] sm:text-4xl">
                                    {current.title}
                                </h3>

                                <p className="mt-4 max-w-[330px] text-xs leading-6 text-[#66665D] sm:text-sm">
                                    {current.description}
                                </p>

                            </div>

                            {/* Product Image */}
                            <motion.img
                                key={current.image}
                                initial={{
                                    opacity: 0,
                                    scale: 0.85,
                                    x: 20,
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                    x: 0,
                                }}
                                transition={{ duration: 0.65 }}
                                src={current.image}
                                alt={current.title}
                                className="absolute bottom-0 right-0 z-10 h-[75%] w-[60%] object-contain object-bottom"
                                draggable="false"
                            />

                            {/* Decorative Circle */}
                            <div className="pointer-events-none absolute -bottom-32 -right-20 size-[350px] rounded-full border border-[#A4863B]/20" />

                            {/* Bottom Badge */}
                            <div className="absolute bottom-5 left-5 z-30 flex items-center gap-2 sm:bottom-7 sm:left-7">

                                <span className="grid size-11 place-items-center rounded-full bg-white text-[#193D30]">
                                    <CurrentIcon size={20} />
                                </span>

                                <span className="text-[10px] font-bold uppercase tracking-wider text-[#193D30]">
                                    Premium Selection
                                </span>

                            </div>

                            {/* Top Icon */}
                            <div className="absolute right-5 top-5 z-30 flex size-10 items-center justify-center rounded-full bg-white text-[#193D30]">
                                <ArrowUpRight size={19} />
                            </div>

                        </motion.div>
                    </AnimatePresence>

                    {/* RIGHT CONTENT */}
                    <div className="flex min-w-0 flex-col justify-between">
                        {/* SMALL CARDS SWIPER */}
                        <div className="relative w-full py-2">
                            <Swiper
                                modules={[Autoplay]}
                                onSwiper={(swiper) => {
                                    swiperRef.current = swiper;
                                }}
                                slidesPerView={2.8}
                                spaceBetween={12}
                                slidesPerGroup={1}
                                loop={true}
                                loopAdditionalSlides={4}
                                speed={700}
                                grabCursor={true}
                                watchSlidesProgress={true}
                                autoplay={{
                                    delay: 3500,
                                    disableOnInteraction: false,
                                    pauseOnMouseEnter: true,
                                }}
                                onSlideChange={(swiper) => {
                                    setActive(swiper.realIndex);
                                }}
                                className="why-swiper w-full"
                            >
                                {features.map((item, index) => (
                                    <SwiperSlide key={item.number}>
                                        <motion.button
                                            type="button"
                                            onClick={() => selectFeature(index)}
                                            whileHover={{ y: -5 }}
                                            whileTap={{ scale: 0.97 }}
                                            className={`relative flex min-h-[155px] w-full flex-col justify-between overflow-hidden p-3 text-left transition-all duration-300 sm:min-h-[190px] ${active === index
                                                ? "ring-1 ring-[#A4863B]"
                                                : ""
                                                }`}
                                            style={{
                                                backgroundColor: item.color,
                                            }}
                                        >

                                            {/* Number */}
                                            <span className="relative z-10 text-[9px] font-bold text-[#A4863B] sm:text-[10px]">
                                                {item.number}
                                            </span>

                                            {/* Title */}
                                            <span className="relative z-10 mt-2 text-[10px] font-semibold leading-4 text-[#193D30] sm:text-xs">
                                                {item.title}
                                            </span>

                                            {/* Image */}
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                className="h-[65%] w-[90%] object-contain object-bottom mt-2"
                                                draggable="false"
                                            />

                                            {/* Arrow */}
                                            <span
                                                className={`absolute right-2 top-2 grid size-7 place-items-center rounded-full transition-colors ${active === index
                                                    ? "bg-[#193D30] text-white"
                                                    : "bg-white text-[#193D30]"
                                                    }`}
                                            >
                                                <ArrowUpRight size={14} />
                                            </span>

                                        </motion.button>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>

                        {/* DESCRIPTION */}
                        <div className="flex flex-1 flex-col justify-center py-3 sm:py-5">

                            <div className="mb-4 h-px w-12 bg-[#A4863B]" />

                            <AnimatePresence mode="wait">

                                <motion.div
                                    key={current.number}
                                    initial={{
                                        opacity: 0,
                                        y: 12,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        y: -8,
                                    }}
                                    transition={{ duration: 0.35 }}
                                >

                                    <h3 className="max-w-[550px] font-serif text-2xl leading-tight text-[#193D30] sm:text-3xl">
                                        Quality that makes every choice special.
                                    </h3>

                                    <p className="mt-4 max-w-[530px] text-xs leading-6 text-[#77766D] sm:text-sm">
                                        {current.description}
                                        {" "}VEDIC ESSENTIALS Premium brings together
                                        quality and natural goodness. Our focus
                                        is to make every experience memorable.
                                    </p>

                                </motion.div>

                            </AnimatePresence>

                            {/* <a
                                href="/about"
                                className="group mt-5 inline-flex w-fit items-center gap-3 border-b border-[#A4863B] pb-2 text-xs font-semibold text-[#193D30] transition-colors hover:text-[#A4863B]"
                            >
                                Explore Our Story

                                <ArrowUpRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </a> */}

                        </div>

                        {/* BOTTOM NAVIGATION */}
                        <div className="flex items-center gap-3 sm:gap-4">

                            <button
                                type="button"
                                onClick={prevSlide}
                                aria-label="Previous feature"
                                className="grid size-10 shrink-0 place-items-center rounded-full bg-[#F1F2ED] text-[#193D30] transition hover:bg-[#193D30] hover:text-white"
                            >
                                <ArrowLeft size={17} />
                            </button>

                            <button
                                type="button"
                                onClick={nextSlide}
                                aria-label="Next feature"
                                className="grid size-10 shrink-0 place-items-center rounded-full bg-[#F1F2ED] text-[#193D30] transition hover:bg-[#193D30] hover:text-white"
                            >
                                <ArrowRight size={17} />
                            </button>

                            {/* Progress Bar */}
                            <div className="relative ml-2 h-[3px] flex-1 overflow-hidden bg-[#EAE9E3]">
                                <motion.div
                                    className="absolute left-0 top-0 h-full bg-[#A4863B]"
                                    animate={{
                                        width: `${((active + 1) /
                                            features.length) *
                                            100
                                            }%`,
                                    }}
                                    transition={{ duration: 0.4 }}
                                />
                            </div>

                            {/* Counter */}
                            <span className="shrink-0 text-[10px] font-bold tracking-widest text-[#193D30]">
                                0{active + 1} / 0{features.length}
                            </span>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
