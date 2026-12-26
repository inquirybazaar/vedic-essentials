
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const products = [
    {
        name: "Cocolate Dates",
        image: "/products/coco-dates.webp",
        category: "Natural Collection",
        description: "Handpicked For Exceptional Taste",
        color: "#48205F",
        textColor: "#F0D6A0",
        pattern: 0,
    },
    {
        name: "Ajwa Dates",
        image: "/products/Ajwa-Dates.webp",
        category: "Premium Selection",
        description: "Finest Ajwa Dates of Saudi Arabia",
        color: "#e6b77f",
        textColor: "#ffffff",
        pattern: 1,
    },
    {
        name: "Kimia Premium",
        image: "/products/Kimia-Premium.webp",
        category: "Natural Goodness",
        description: "Experience Naturally Rich Sweetness",
        color: "#83b82b",
        textColor: "#ffffff",
        pattern: 2,
    },
    {
        name: "Seedless Dates",
        image: "/products/seedless-dates.webp",
        category: "Golden Collection",
        description: "A Touch Of Premium Quality",
        color: "#821E25",
        textColor: "#F0CE77",
        pattern: 3,
    },
    {
        name: "Zahidi Dates",
        image: "/products/zahidi.webp",
        category: "Premium Quality",
        description: "Discover The Taste Of Premium Dates",
        color: "#713B20",
        textColor: "#F4A51C",
        pattern: 4,
    },
    {
        name: "Fard Dates",
        image: "/products/fard.webp",
        category: "Premium Quality",
        description: "Discover The Taste Of Premium Dates",
        color: "#075B27",
        textColor: "#F5D65C",
        pattern: 5,
    },
];


const CardPattern = ({ variant = 0 }) => {
    const patterns = [
        <>
            <path d="M0 100 Q100 0 200 100 T400 100" />
            <circle cx="60" cy="60" r="35" />
            <circle cx="330" cy="220" r="65" />
            <path d="M20 250 L100 170 L180 250" />
        </>,
        <>
            <path d="M0 0 C120 100 200 -50 400 100" />
            <circle cx="300" cy="80" r="45" />
            <circle cx="80" cy="230" r="70" />
            <path d="M200 0 L400 200 M0 200 L200 400" />
        </>,
        <>
            <path d="M0 180 Q100 50 200 180 T400 180" />
            <path d="M0 220 Q100 90 200 220 T400 220" />
            <circle cx="320" cy="60" r="55" />
        </>,
        <>
            <path d="M0 0 L120 120 L0 240 M400 0 L280 120 L400 240" />
            <circle cx="200" cy="120" r="75" />
            <circle cx="200" cy="120" r="35" />
        </>,
        <>
            <path d="M0 250 Q100 100 200 250 T400 250" />
            <circle cx="90" cy="70" r="50" />
            <circle cx="320" cy="200" r="80" />
            <path d="M150 0 Q200 100 250 0" />
        </>,
    ];

    return (
        <svg
            viewBox="0 0 400 300"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.13"
            aria-hidden="true"
        >
            {patterns[variant % patterns.length]}
        </svg>
    );
};


export default function ProductSlider() {
    const trackRef = useRef(null);
    const cardsRef = useRef([]);
    const [index, setIndex] = useState(0);
    const [visible, setVisible] = useState(3);

    const maxIndex = Math.max(0, products.length - visible);

    // Responsive visible products
    useEffect(() => {
        const updateVisible = () => {
            const width = window.innerWidth;

            if (width < 768) {
                setVisible(1);
            } else if (width < 1024) {
                setVisible(2);
            } else {
                setVisible(3);
            }
        };

        updateVisible();

        window.addEventListener("resize", updateVisible);

        return () => {
            window.removeEventListener("resize", updateVisible);
        };
    }, []);

    // Keep slider index valid after resizing
    useEffect(() => {
        setIndex((prev) => Math.min(prev, maxIndex));
    }, [maxIndex]);

    // GSAP slide animation
    useEffect(() => {
        if (!trackRef.current || !cardsRef.current[index]) return;

        gsap.to(trackRef.current, {
            x: -cardsRef.current[index].offsetLeft,
            duration: 0.8,
            ease: "power3.inOut",
            overwrite: true,
        });
    }, [index, visible]);

    // Infinite autoplay - every 6 seconds
    useEffect(() => {
        const autoplay = setInterval(() => {
            setIndex((prev) => {
                return prev >= maxIndex ? 0 : prev + 1;
            });
        }, 6000);

        return () => clearInterval(autoplay);
    }, [maxIndex]);

    // Manual navigation
    const moveSlider = useCallback(
        (direction) => {
            setIndex((prev) => {
                return Math.max(
                    0,
                    Math.min(maxIndex, prev + direction)
                );
            });
        },
        [maxIndex]
    );

    return (
        <section className="relative w-full overflow-hidden">

            <div className="relative w-full overflow-hidden">

                <div
                    ref={trackRef}
                    className="flex gap-0"
                    style={{ willChange: "transform" }}
                >
                    {products.map((product, i) => (
                        <motion.div
                            key={product.name}
                            ref={(el) => (cardsRef.current[i] = el)}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.6,
                                delay: i * 0.08,
                            }}
                            style={{
                                backgroundColor: product.color,
                                color: product.textColor,
                            }}
                            className="group relative flex h-[150px] min-w-0 shrink-0 basis-full items-center overflow-hidden px-3 sm:h-[200px] sm:basis-1/2 sm:px-5 lg:h-[250px] lg:basis-1/3 lg:px-7"
                        >

                            {/* Decorative Background */}
                            <div className="pointer-events-none absolute -right-16 -top-20 size-52 rounded-full bg-white/10 blur-sm transition-transform duration-700 group-hover:scale-125" />

                            <div className="pointer-events-none absolute -bottom-20 -left-16 size-52 rounded-full bg-black/[0.04] blur-xl" />

                            {/* Decorative SVG Pattern */}
                            <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
                                <CardPattern variant={i % 5} />
                            </div>

                            {/* Left Content */}
                            <div className="relative z-10 flex w-[52%] shrink-0 flex-col items-start">

                                <span className="mb-2 text-[9px] font-bold tracking-wider sm:mb-3 sm:text-[11px]">
                                    {product.category}
                                </span>

                                <h2 className="max-w-[220px] text-lg font-extrabold leading-[1.2] sm:text-2xl lg:text-[27px]">
                                    {product.name}
                                </h2>

                                <p className="mt-2 max-w-[200px] text-[9px] font-medium leading-relaxed opacity-90 sm:mt-3 sm:text-xs">
                                    {product.description}
                                </p>

                                <Link
                                    href="/our-products"
                                    className="mt-3 inline-flex min-h-8 items-center gap-2 border border-current px-3 text-[9px] font-bold transition-all duration-300 hover:bg-white hover:text-[#252525] sm:mt-6 sm:min-h-11 sm:px-5 sm:text-xs"
                                >
                                    Shop Now
                                    <ArrowUpRight size={14} />
                                </Link>
                            </div>

                            {/* Product Image */}
                            <div className="relative flex h-full min-w-0 flex-1 items-center justify-center">

                                <motion.img
                                    src={product.image}
                                    alt={product.name}
                                    draggable="false"
                                    className="relative z-10 h-full w-full object-contain"
                                    whileHover={{
                                        scale: 1.07,
                                        rotate: -2,
                                    }}
                                    transition={{
                                        duration: 0.5,
                                        ease: "easeOut",
                                    }}
                                />

                            </div>

                        </motion.div>
                    ))}
                </div>

                {/* Previous Button */}
                <button
                    onClick={() => moveSlider(-1)}
                    disabled={index === 0}
                    aria-label="Previous products"
                    className="absolute left-2 top-1/2 z-30 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#292719] shadow-lg transition hover:bg-white disabled:pointer-events-none disabled:opacity-0 md:left-4 md:size-11"
                >
                    <ChevronLeft size={20} />
                </button>

                {/* Next Button */}
                <button
                    onClick={() => moveSlider(1)}
                    disabled={index >= maxIndex}
                    aria-label="Next products"
                    className="absolute right-2 top-1/2 z-30 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#292719] shadow-lg transition hover:bg-white disabled:pointer-events-none disabled:opacity-0 md:right-4 md:size-11"
                >
                    <ChevronRight size={20} />
                </button>

            </div>
        </section>
    );
}
