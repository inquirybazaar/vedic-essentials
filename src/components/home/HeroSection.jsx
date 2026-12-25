
"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import ContactPopup from "../layout/ContactPopup";

const products = [
    {
        name: "Fard Dates",
        image: "/products/fard.webp",
        background: "#075B27",
        accent: "#F5D65C",
        description:
            "Experience the rich taste and distinctive texture of premium Fard Dates, selected for exceptional quality.",
    },
    {
        name: "Chocolate Dates",
        image: "/products/coco-dates.webp",
        background: "#48205F",
        accent: "#F0D6A0",
        description:
            "Indulge in the delicious combination of premium dates and rich chocolate for a truly delightful treat.",
    },
    {
        name: "Arabian Dates",
        image: "/products/arabian-dates.webp",
        background: "#C98B05",
        accent: "#17277D",
        description:
            "Experience the rich taste and natural sweetness of Arabian Dates, carefully selected for premium quality and delightful moments.",
    },
    {
        name: "Seedless Dates",
        image: "/products/seedless-dates.webp",
        background: "#821E25",
        accent: "#F0CE77",
        description:
            "Enjoy the natural sweetness of Golden Tree Seedless Dates, deliciously convenient and ready to enjoy.",
    },
    {
        name: "Zahidi Dates",
        image: "/products/zahidi.webp",
        background: "#713B20",
        accent: "#F4A51C",
        description:
            "Discover the delicious taste of Zahidi Dates, with their distinctive golden-brown appearance and naturally sweet flavour.",
    },
];

export default function HeroSection() {
    const [active, setActive] = useState(0);
    const [contactOpen, setContactOpen] = useState(false);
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

    return (<>
        <section ref={heroRef} className="relative isolate flex min-h-[95svh] w-full flex-col overflow-hidden text-white">
            {/* Hero Content */}
            <div className="mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 items-center gap-2 px-6 pt-8 md:px-12 lg:grid-cols-[1fr_1.05fr] lg:px-20 lg:pt-15">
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
                                    href="/our-products"
                                    className="group flex min-h-12 items-center gap-5 bg-white px-6 text-[10px] font-extrabold tracking-wider text-[#30251b] transition hover:-translate-y-1 hover:bg-[#e8cf85]"
                                >
                                    ORDER NOW
                                    <ArrowUpRight
                                        size={16}
                                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                    />
                                </a>

                                <button
                                    type="button"
                                    onClick={() => setContactOpen(true)}
                                    className="flex min-h-12 items-center border border-white/60 px-6 text-[10px] font-bold tracking-wider transition hover:bg-white/15"
                                >
                                    EXPLORE MORE
                                </button>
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
                        <span className="ml-1 text-xs text-white/60">
                            / {String(products.length).padStart(2, "0")}
                        </span>
                    </div>
                </div>
            </div>
        </section>

        <ContactPopup
            open={contactOpen}
            onClose={() => setContactOpen(false)}
            productName={product.name}
        />
    </>
    );
}
