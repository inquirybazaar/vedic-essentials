
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

const categories = [
    { name: "Ajwa Dates", image: "/png/ajwadates.webp", number: "01" },
    { name: "Kimia Dates", image: "/png/farddates.webp", number: "02" },
    { name: "Medjoul Dates", image: "/png/mejdooldates.webp", number: "03" },
    { name: "Safawi Dates", image: "/png/seedles.webp", number: "04" },
    { name: "Mabroom Dates", image: "/png/mabroom.webp", number: "05" },
    { name: "Sukkari Dates", image: "/png/sukkari.webp", number: "06" },
];

export default function DateCategories() {
    const trackRef = useRef(null);
    const cardsRef = useRef([]);
    const timerRef = useRef(null);
    const animatingRef = useRef(false);

    const [index, setIndex] = useState(0);
    const [visible, setVisible] = useState(6);

    const maxIndex = Math.max(0, categories.length - visible);

    useEffect(() => {
        const updateVisible = () => {
            setVisible(window.innerWidth < 768 ? 3 : 6);
            setIndex(0);
        };

        updateVisible();
        window.addEventListener("resize", updateVisible);

        return () => window.removeEventListener("resize", updateVisible);
    }, []);

    useEffect(() => {
        if (!trackRef.current || !cardsRef.current[index]) return;

        gsap.to(trackRef.current, {
            x: -cardsRef.current[index].offsetLeft,
            duration: 0.75,
            ease: "power3.inOut",
            overwrite: true,
            onStart: () => {
                animatingRef.current = true;
            },
            onComplete: () => {
                animatingRef.current = false;
            },
        });
    }, [index, visible]);

    const nextSlide = useCallback(() => {
        if (animatingRef.current) return;
        setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, [maxIndex]);

    const prevSlide = useCallback(() => {
        if (animatingRef.current) return;
        setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
    }, [maxIndex]);

    useEffect(() => {
        timerRef.current = setInterval(nextSlide, 3500);
        return () => clearInterval(timerRef.current);
    }, [nextSlide]);

    return (
        <section className="relative overflow-hidden bg-[#fff] py-6 sm:py-8 lg:py-10">

            {/* Decorative background */}
            <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#A4863B]/[0.06] blur-3xl" />
            <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#193D30]/[0.04] blur-3xl" />

            <div className="relative mx-auto max-w-[1450px] px-4 sm:px-10 lg:px-16">

                {/* Heading */}
                <div className="flex items-end justify-between gap-5">
                    <div>
                        <div className="flex items-center gap-3">
                            <span className="h-px w-8 bg-[#A4863B]" />
                            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A4863B] sm:text-xs">
                                Discover Our Collection
                            </span>
                        </div>

                        <h2 className="font-serif text-3xl leading-tight text-[#193D30] sm:text-4xl lg:text-5xl">
                            Explore Our <span className="italic text-[#A4863B]">Dates</span>
                        </h2>
                    </div>

                    {/* Navigation */}
                    <div className="hidden items-center gap-2 sm:flex">
                        <button
                            onClick={prevSlide}
                            aria-label="Previous categories"
                            className="grid size-11 place-items-center rounded-full border border-[#193D30]/20 text-[#193D30] transition duration-300 hover:border-[#193D30] hover:bg-[#193D30] hover:text-white"
                        >
                            <ChevronLeft size={20} />
                        </button>

                        <button
                            onClick={nextSlide}
                            aria-label="Next categories"
                            className="grid size-11 place-items-center rounded-full bg-[#193D30] text-white transition duration-300 hover:bg-[#A4863B]"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>

                {/* Slider */}
                <div className="overflow-hidden py-6">
                    <div
                        ref={trackRef}
                        className="flex items-stretch"
                        style={{ willChange: "transform" }}
                    >
                        {categories.map((category, i) => (
                            <motion.a
                                href="/our-products"
                                key={category.name}
                                ref={(el) => (cardsRef.current[i] = el)}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: i * 0.05,
                                }}
                                className="group w-1/3 shrink-0 px-1.5 sm:px-2 md:w-1/6"
                            >
                                <div className="relative h-full overflow-hidden rounded-2xl border border-[#193D30]/10 bg-white transition-all duration-500 group-hover:-translate-y-2 group-hover:border-[#A4863B]/50 group-hover:shadow-[0_18px_45px_rgba(25,61,48,0.10)]">

                                    {/* Image area */}
                                    <div className="relative flex aspect-[4/4.3] items-center justify-center overflow-hidden bg-[#F5F1E8] p-3 sm:p-4 lg:p-5">

                                        <span className="absolute left-3 top-3 font-serif text-xs text-[#A4863B]/70">
                                            {category.number}
                                        </span>

                                        <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-transparent to-[#A4863B]/10" />

                                        <motion.img
                                            src={category.image}
                                            alt={category.name}
                                            loading="lazy"
                                            draggable="false"
                                            className="relative z-10 h-full w-full object-contain drop-shadow-[0_12px_12px_rgba(0,0,0,0.08)]"
                                            whileHover={{
                                                scale: 1.12,
                                                rotate: -4,
                                            }}
                                            transition={{
                                                duration: 0.5,
                                                ease: "easeOut",
                                            }}
                                        />

                                        <div className="absolute bottom-3 right-3 grid size-7 place-items-center rounded-full bg-white text-[#193D30] opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100">
                                            <ArrowUpRight size={15} />
                                        </div>
                                    </div>

                                    {/* Card details */}
                                    <div className="flex items-center justify-between gap-1 px-2.5 py-4 sm:px-3 sm:py-3 lg:px-4">
                                        <div className="min-w-0">
                                            <h3 className="truncate font-serif text-xs font-semibold text-[#193D30] sm:text-sm lg:text-base">
                                                {category.name}
                                            </h3>

                                            <span className="mt-1.5 block h-px w-5 bg-[#A4863B] transition-all duration-500 group-hover:w-10" />
                                        </div>

                                        <ArrowUpRight
                                            size={16}
                                            className="shrink-0 text-[#A4863B] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                        />
                                    </div>

                                </div>
                            </motion.a>
                        ))}
                    </div>
                </div>

                {/* Mobile Navigation */}
                {/* <div className="mt-6 flex justify-center gap-3 sm:hidden">
                    <button
                        onClick={prevSlide}
                        aria-label="Previous categories"
                        className="grid size-10 place-items-center rounded-full border border-[#193D30]/20 bg-white text-[#193D30] shadow-sm"
                    >
                        <ChevronLeft size={19} />
                    </button>

                    <button
                        onClick={nextSlide}
                        aria-label="Next categories"
                        className="grid size-10 place-items-center rounded-full bg-[#193D30] text-white shadow-sm"
                    >
                        <ChevronRight size={19} />
                    </button>
                </div> */}

                {/* Bottom indicator */}
                <div className="flex items-center justify-center gap-2">
                    {categories.map((category, i) => (
                        <button
                            key={category.name}
                            onClick={() => {
                                if (!animatingRef.current) {
                                    setIndex(Math.min(i, maxIndex));
                                }
                            }}
                            aria-label={`Go to ${category.name}`}
                            className={`h-1 rounded-full transition-all duration-300 ${i >= index && i < index + visible
                                ? "w-7 bg-[#A4863B]"
                                : "w-2 bg-[#193D30]/20"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
