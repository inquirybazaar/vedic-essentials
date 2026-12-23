
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ChevronLeft, ChevronRight } from "lucide-react";

const categories = [
    { name: "Ajwa Dates", image: "/png/ajwadates.webp" },
    { name: "Kimia Dates", image: "/png/farddates.webp" },
    { name: "Medjoul Dates", image: "/png/mejdooldates.webp" },
    { name: "Safawi Dates", image: "/png/seedles.webp" },
    { name: "Mabroom Dates", image: "/png/mabroom.webp" },
    { name: "Sukkari Dates", image: "/png/sukkari.webp" },
];

export default function DateCategories() {
    const trackRef = useRef(null);
    const cardsRef = useRef([]);
    const timerRef = useRef(null);
    const animatingRef = useRef(false);

    const [index, setIndex] = useState(0);
    const [visible, setVisible] = useState(6);

    const maxIndex = categories.length - visible;

    // Responsive visible items
    useEffect(() => {
        const updateVisible = () => {
            setVisible(window.innerWidth < 768 ? 3 : 6);
            setIndex(0);
        };

        updateVisible();
        window.addEventListener("resize", updateVisible);

        return () => window.removeEventListener("resize", updateVisible);
    }, []);

    // GSAP slide animation
    useEffect(() => {
        if (!trackRef.current || !cardsRef.current[index]) return;

        gsap.to(trackRef.current, {
            x: -cardsRef.current[index].offsetLeft,
            duration: 0.7,
            ease: "power3.inOut",
            overwrite: true,
            onComplete: () => {
                animatingRef.current = false;
            },
            onStart: () => {
                animatingRef.current = true;
            },
        });
    }, [index, visible]);

    // Next slide with infinite loop
    const nextSlide = useCallback(() => {
        if (animatingRef.current) return;

        setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, [maxIndex]);

    // Previous slide with infinite loop
    const prevSlide = useCallback(() => {
        if (animatingRef.current) return;

        setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
    }, [maxIndex]);

    // Autoplay every 3 seconds
    useEffect(() => {
        timerRef.current = setInterval(() => {
            nextSlide();
        }, 3000);

        return () => clearInterval(timerRef.current);
    }, [nextSlide]);

    return (
        <section className="relative w-full overflow-hidden bg-white py-6 sm:py-8 lg:py-10">

            <div className="relative mx-auto max-w-[1450px] px-8 sm:px-12 lg:px-16">

                {/* Slider */}
                <div className="overflow-">
                    <div
                        ref={trackRef}
                        className="flex items-start"
                        style={{ willChange: "transform" }}
                    >
                        {categories.map((category, i) => (
                            <motion.a
                                href="/shop"
                                key={category.name}
                                ref={(el) => (cardsRef.current[i] = el)}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.4,
                                    delay: i * 0.06,
                                }}
                                whileHover={{ y: -8 }}
                                whileTap={{ scale: 0.96 }}
                                className="group flex w-1/3 shrink-0 cursor-pointer flex-col items-center px-2 md:w-1/6 md:px-3"
                            >

                                {/* Circular Image */}
                                <motion.div
                                    className="relative flex aspect-square w-full max-w-[115px] items-center justify-center rounded-full border-[4px] border-[#eeeeee] bg-white p-2 transition-all duration-500 group-hover:border-[#c9a34d] group-hover:shadow-[0_12px_30px_rgba(183,147,66,0.18)] sm:max-w-[125px] lg:max-w-[150px]"
                                    whileHover={{ scale: 1.06 }}
                                >
                                    <div className="absolute inset-2 rounded-full bg-[#faf8f1] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                                    <motion.img
                                        src={category.image}
                                        alt={category.name}
                                        loading="lazy"
                                        draggable="false"
                                        className="relative z-10 h-full w-full object-contain"
                                        whileHover={{
                                            scale: 1.13,
                                            rotate: -5,
                                        }}
                                        transition={{ duration: 0.4 }}
                                    />
                                </motion.div>

                                {/* Category Name */}
                                <span className="mt-3 whitespace-nowrap text-center text-[10px] font-semibold text-[#292929] transition-colors duration-300 group-hover:text-[#a17a25] sm:mt-4 sm:text-xs lg:text-sm">
                                    {category.name}
                                </span>

                                <span className="mt-1.5 h-[2px] w-0 rounded-full bg-[#c4a04e] transition-all duration-300 group-hover:w-8" />

                            </motion.a>
                        ))}
                    </div>
                </div>

                {/* Previous */}
                <button
                    onClick={prevSlide}
                    aria-label="Previous categories"
                    className="absolute left-0 top-1/2 z-20 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-[#e5e5e5] bg-white text-[#292929] shadow-sm transition hover:border-[#c9a34d] hover:bg-[#c9a34d] hover:text-white sm:size-10"
                >
                    <ChevronLeft size={19} />
                </button>

                {/* Next */}
                <button
                    onClick={nextSlide}
                    aria-label="Next categories"
                    className="absolute right-0 top-1/2 z-20 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-[#e5e5e5] bg-white text-[#292929] shadow-sm transition hover:border-[#c9a34d] hover:bg-[#c9a34d] hover:text-white sm:size-10"
                >
                    <ChevronRight size={19} />
                </button>

            </div>
        </section>
    );
}
