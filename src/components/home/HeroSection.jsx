
"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";

const products = [
    {
        name: "Farad Dates",
        image: "/products/farad-dates.webp",
        background: "#80643a",
        accent: "#e8c653",
        description:
            "Experience the rich taste and natural sweetness of premium Farad Dates, carefully selected for exceptional quality.",
    },
    {
        name: "Black Dates",
        image: "/products/king-black-dates.webp",
        background: "#a79a50",
        accent: "#f1d968",
        description:
            "Discover the rich, naturally sweet flavour of King Black Dates, sourced from trusted farmers.",
    },
    {
        name: "Noor Dates",
        image: "/products/noor-dates.webp",
        background: "#63301e",
        accent: "#d9a849",
        description:
            "Enjoy the delightful taste and premium quality of Noor Dates, selected for every special moment.",
    },
    {
        name: "Seedless Dates",
        image: "/products/seedless-dates.webp",
        background: "#852e2b",
        accent: "#f2a16b",
        description:
            "Naturally delicious and ready to enjoy. Experience the goodness of Golden Tree Seedless Dates.",
    },
];

export default function HeroSection() {
    const [active, setActive] = useState(0);

    const heroRef = useRef(null);
    const productRef = useRef(null);
    const activeRef = useRef(0);
    const timerRef = useRef(null);
    const isAnimating = useRef(false);

    const product = products[active];

    const changeSlide = useCallback((next) => {
        if (
            next === activeRef.current ||
            isAnimating.current ||
            !productRef.current ||
            !heroRef.current
        ) return;

        isAnimating.current = true;

        const image = productRef.current;
        const hero = heroRef.current;

        const tl = gsap.timeline({
            onComplete: () => {
                isAnimating.current = false;
            },
        });

        tl.to(image, {
            opacity: 0,
            x: 100,
            rotate: 12,
            scale: 0.85,
            duration: 0.4,
            ease: "power3.in",
        })
            .to(
                hero,
                {
                    backgroundColor: products[next].background,
                    duration: 0.65,
                    ease: "power2.inOut",
                },
                "-=0.15"
            )
            .call(() => {
                activeRef.current = next;
                setActive(next);
            })
            .set(image, {
                x: -100,
                rotate: -12,
                scale: 0.85,
                opacity: 0,
            })
            .to(image, {
                opacity: 1,
                x: 0,
                rotate: -5,
                scale: 1,
                duration: 0.8,
                ease: "power3.out",
            });
    }, []);

    const startAutoplay = useCallback(() => {
        clearInterval(timerRef.current);

        timerRef.current = setInterval(() => {
            if (!isAnimating.current) {
                changeSlide((activeRef.current + 1) % products.length);
            }
        }, 5000);
    }, [changeSlide]);

    useEffect(() => {
        gsap.set(heroRef.current, {
            backgroundColor: products[0].background,
        });

        gsap.fromTo(
            productRef.current,
            { opacity: 0, x: 100, rotate: 8, scale: 0.85 },
            {
                opacity: 1,
                x: 0,
                rotate: -5,
                scale: 1,
                duration: 1.3,
                ease: "power3.out",
            }
        );

        startAutoplay();

        return () => {
            clearInterval(timerRef.current);
            gsap.killTweensOf([heroRef.current, productRef.current]);
        };
    }, [startAutoplay]);

    const handleSelect = (index) => {
        clearInterval(timerRef.current);
        changeSlide(index);
        startAutoplay();
    };

    return (
        <section
            ref={heroRef}
            className="relative isolate flex min-h-[82svh] w-full flex-col overflow-hidden text-white"
        >
            {/* Hero Content */}
            <div className="mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 items-center gap-2 px-6 pb-8 pt-8 md:px-12 lg:grid-cols-[1fr_1.05fr] lg:px-20 lg:pb-8 lg:pt-0">
                {/* Left content */}
                <div className="relative z-10 mx-auto w-full max-w-[800px] text-center lg:mx-0 lg:text-left">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="mb-4 inline-block text-[9px] font-bold tracking-[4px] text-white/80 md:text-[11px]">
                                PREMIUM QUALITY DATES
                            </span>

                            <h1 className="font-serif text-nowrap text-[clamp(36px,5.5vw,65px)] font-black uppercase leading-[1]"
                                style={{ color: product.accent }}
                            >
                                DISCOVER THE
                                <br />
                                ART OF
                                <br />
                                {product.name}
                            </h1>

                            <p className="mx-auto mt-5 max-w-[500px] text-xs leading-6 text-white/80 lg:mx-0 lg:text-sm">
                                {product.description}
                            </p>

                            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                                <a
                                    href="/shop"
                                    className="group flex min-h-12 items-center gap-5 bg-white px-6 text-[10px] font-extrabold tracking-wider text-[#30251b] transition hover:-translate-y-1 hover:bg-[#e8cf85]"
                                >
                                    ORDER NOW
                                    <ArrowUpRight
                                        size={16}
                                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                    />
                                </a>

                                <a
                                    href="/about"
                                    className="flex min-h-12 items-center border border-white/60 px-6 text-[10px] font-bold tracking-wider transition hover:bg-white/15"
                                >
                                    EXPLORE MORE
                                </a>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Features */}
                    <div className="mt-10 flex justify-center gap-6 sm:gap-10 lg:justify-start">
                        {[
                            ["100%", "Natural Goodness"],
                            ["PREMIUM", "Selected Quality"],
                            ["FRESH", "Rich In Taste"],
                        ].map(([heading, text]) => (
                            <div key={heading} className="flex flex-col gap-1 text-left">
                                <strong className="text-[9px] tracking-wider text-[#f5dda1] sm:text-[11px]">
                                    {heading}
                                </strong>
                                <span className="text-[8px] text-white/70 sm:text-[10px]">
                                    {text}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right product */}
                <div className="relative flex h-[min(46vh,390px)] min-h-[260px] items-center justify-center md:h-[520px] lg:h-[min(70vh,680px)]">
                    <div className="absolute h-[65%] w-[65%] rounded-full bg-white/10 blur-[80px]" />

                    <img
                        ref={productRef}
                        src={product.image}
                        alt={product.name}
                        className="relative z-10 h-full w-full object-contain drop-shadow-[20px_35px_25px_rgba(0,0,0,0.2)] will-change-transform"
                        draggable="false"
                    />

                    <div className="absolute bottom-1 right-0 z-20 font-serif text-2xl md:bottom-5 md:text-4xl">
                        0{active + 1}
                        <span className="ml-1 text-xs text-white/60">/ 04</span>
                    </div>
                </div>
            </div>

            {/* Bottom navigation */}
            {/* <div className="relative z-20 flex flex-col items-center justify-between gap-6 px-6 pb-7 md:flex-row md:px-12 lg:px-20">
                <div className="flex w-full items-center justify-between gap-3 md:w-auto md:gap-7">
                    {products.map((item, index) => (
                        <button
                            key={item.name}
                            onClick={() => handleSelect(index)}
                            className={`group w-[23%] cursor-pointer text-left md:w-[115px] ${active === index ? "text-white" : "text-white/50"
                                }`}
                        >
                            <span className="text-[10px] font-bold">
                                0{index + 1}
                            </span>

                            <div className="my-2 h-px w-full overflow-hidden bg-white/30">
                                <div
                                    className={`h-full bg-white transition-all duration-300 ${active === index ? "w-full" : "w-0"
                                        }`}
                                />
                            </div>

                            <span className="block truncate text-[8px] md:text-[10px]">
                                {item.name}
                            </span>
                        </button>
                    ))}
                </div>
            </div> */}
        </section>
    );
}
