
// "use client";

// import { useEffect, useRef, useState, useCallback } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import gsap from "gsap";
// import { ArrowUpRight } from "lucide-react";
// import ContactPopup from "../layout/ContactPopup";

// const products = [
//     {
//         name: "Fard Dates",
//         image: "/products/fard.webp",
//         background: "#075B27",
//         accent: "#F5D65C",
//         description:
//             "Experience the rich taste and distinctive texture of premium Fard Dates, selected for exceptional quality.",
//     },
//     {
//         name: "Chocolate Dates",
//         image: "/products/coco-dates.webp",
//         background: "#48205F",
//         accent: "#F0D6A0",
//         description:
//             "Indulge in the delicious combination of premium dates and rich chocolate for a truly delightful treat.",
//     },
//     {
//         name: "Arabian Dates",
//         image: "/products/arabian-dates.webp",
//         background: "#C98B05",
//         accent: "#17277D",
//         description:
//             "Experience the rich taste and natural sweetness of Arabian Dates, carefully selected for premium quality and delightful moments.",
//     },
//     {
//         name: "Seedless Dates",
//         image: "/products/seedless-dates.webp",
//         background: "#821E25",
//         accent: "#F0CE77",
//         description:
//             "Enjoy the natural sweetness of Golden Tree Seedless Dates, deliciously convenient and ready to enjoy.",
//     },
//     {
//         name: "Zahidi Dates",
//         image: "/products/zahidi.webp",
//         background: "#713B20",
//         accent: "#F4A51C",
//         description:
//             "Discover the delicious taste of Zahidi Dates, with their distinctive golden-brown appearance and naturally sweet flavour.",
//     },
// ];

// export default function HeroSection() {
//     const [active, setActive] = useState(0);
//     const [contactOpen, setContactOpen] = useState(false);
//     const heroRef = useRef(null);
//     const productRef = useRef(null);
//     const activeRef = useRef(0);
//     const timerRef = useRef(null);
//     const isAnimating = useRef(false);

//     const product = products[active];

//     const changeSlide = useCallback((next) => {
//         if (
//             next === activeRef.current ||
//             isAnimating.current ||
//             !productRef.current ||
//             !heroRef.current
//         ) return;

//         isAnimating.current = true;

//         const image = productRef.current;
//         const hero = heroRef.current;

//         const tl = gsap.timeline({
//             onComplete: () => {
//                 isAnimating.current = false;
//             },
//         });

//         tl.to(image, {
//             opacity: 0,
//             x: 100,
//             rotate: 12,
//             scale: 0.85,
//             duration: 0.4,
//             ease: "power3.in",
//         })
//             .to(
//                 hero,
//                 {
//                     backgroundColor: products[next].background,
//                     duration: 0.65,
//                     ease: "power2.inOut",
//                 },
//                 "-=0.15"
//             )
//             .call(() => {
//                 activeRef.current = next;
//                 setActive(next);
//             })
//             .set(image, {
//                 x: -100,
//                 rotate: -12,
//                 scale: 0.85,
//                 opacity: 0,
//             })
//             .to(image, {
//                 opacity: 1,
//                 x: 0,
//                 rotate: -5,
//                 scale: 1,
//                 duration: 0.8,
//                 ease: "power3.out",
//             });
//     }, []);

//     const startAutoplay = useCallback(() => {
//         clearInterval(timerRef.current);

//         timerRef.current = setInterval(() => {
//             if (!isAnimating.current) {
//                 changeSlide((activeRef.current + 1) % products.length);
//             }
//         }, 5000);
//     }, [changeSlide]);

//     useEffect(() => {
//         gsap.set(heroRef.current, {
//             backgroundColor: products[0].background,
//         });

//         gsap.fromTo(
//             productRef.current,
//             { opacity: 0, x: 100, rotate: 8, scale: 0.85 },
//             {
//                 opacity: 1,
//                 x: 0,
//                 rotate: -5,
//                 scale: 1,
//                 duration: 1.3,
//                 ease: "power3.out",
//             }
//         );

//         startAutoplay();

//         return () => {
//             clearInterval(timerRef.current);
//             gsap.killTweensOf([heroRef.current, productRef.current]);
//         };
//     }, [startAutoplay]);

//     const handleSelect = (index) => {
//         clearInterval(timerRef.current);
//         changeSlide(index);
//         startAutoplay();
//     };

//     return (<>
//         <section ref={heroRef} className="relative isolate flex min-h-[95svh] w-full flex-col overflow-hidden text-white">
//             {/* Hero Content */}
//             <div className="mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 items-center gap-2 px-6 pt-8 md:px-12 lg:grid-cols-[1fr_1.05fr] lg:px-20 lg:pt-15">
//                 {/* Left content */}
//                 <div className="relative z-10 mx-auto w-full max-w-[800px] text-center lg:mx-0 lg:text-left">
//                     <AnimatePresence mode="wait">
//                         <motion.div
//                             key={active}
//                             initial={{ opacity: 0, y: 25 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             exit={{ opacity: 0, y: -15 }}
//                             transition={{ duration: 0.5 }}
//                         >
//                             <span className="mb-4 inline-block text-[9px] font-bold tracking-[4px] text-white/80 md:text-[11px]">
//                                 PREMIUM QUALITY DATES
//                             </span>

//                             <h1 className="font-serif text-nowrap text-[clamp(36px,5.5vw,65px)] font-black uppercase leading-[1]"
//                                 style={{ color: product.accent }}
//                             >
//                                 DISCOVER THE
//                                 <br />
//                                 ART OF
//                                 <br />
//                                 {product.name}
//                             </h1>

//                             <p className="mx-auto mt-5 max-w-[500px] text-xs leading-6 text-white/80 lg:mx-0 lg:text-sm">
//                                 {product.description}
//                             </p>

//                             <div className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
//                                 <a
//                                     href="/our-products"
//                                     className="group flex min-h-12 items-center gap-5 bg-white px-6 text-[10px] font-extrabold tracking-wider text-[#30251b] transition hover:-translate-y-1 hover:bg-[#e8cf85]"
//                                 >
//                                     ORDER NOW
//                                     <ArrowUpRight
//                                         size={16}
//                                         className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
//                                     />
//                                 </a>

//                                 <button
//                                     type="button"
//                                     onClick={() => setContactOpen(true)}
//                                     className="flex min-h-12 items-center border border-white/60 px-6 text-[10px] font-bold tracking-wider transition hover:bg-white/15"
//                                 >
//                                     EXPLORE MORE
//                                 </button>
//                             </div>
//                         </motion.div>
//                     </AnimatePresence>

//                     {/* Features */}
//                     <div className="mt-10 flex justify-center gap-6 sm:gap-10 lg:justify-start">
//                         {[
//                             ["100%", "Natural Goodness"],
//                             ["PREMIUM", "Selected Quality"],
//                             ["FRESH", "Rich In Taste"],
//                         ].map(([heading, text]) => (
//                             <div key={heading} className="flex flex-col gap-1 text-left">
//                                 <strong className="text-[9px] tracking-wider text-[#f5dda1] sm:text-[11px]">
//                                     {heading}
//                                 </strong>
//                                 <span className="text-[8px] text-white/70 sm:text-[10px]">
//                                     {text}
//                                 </span>
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//                 {/* Right product */}
//                 <div className="relative flex h-[min(46vh,390px)] min-h-[260px] items-center justify-center md:h-[520px] lg:h-[min(70vh,680px)]">
//                     <div className="absolute h-[65%] w-[65%] rounded-full bg-white/10 blur-[80px]" />

//                     <img
//                         ref={productRef}
//                         src={product.image}
//                         alt={product.name}
//                         className="relative z-10 h-full w-full object-contain drop-shadow-[20px_35px_25px_rgba(0,0,0,0.2)] will-change-transform"
//                         draggable="false"
//                     />

//                     <div className="absolute bottom-1 right-0 z-20 font-serif text-2xl md:bottom-5 md:text-4xl">
//                         0{active + 1}
//                         <span className="ml-1 text-xs text-white/60">
//                             / {String(products.length).padStart(2, "0")}
//                         </span>
//                     </div>
//                 </div>
//             </div>
//         </section>

//         <ContactPopup
//             open={contactOpen}
//             onClose={() => setContactOpen(false)}
//             productName={product.name}
//         />
//     </>
//     );
// }


"use client";
import { useEffect, useRef, useState } from "react";

const SLIDES = [
    {
        name: "Ajwa Dates",
        image: "/plates/ajwa.webp",
        bg: "#173B2A",
        ink: "#F5DFA6",
    },
    {
        name: "Fard Dates",
        image: "/plates/Fard.webp",
        bg: "#70451F",
        ink: "#F8D77A",
    },
    {
        name: "Chocolate Dates",
        image: "/plates/coco-dates.webp",
        bg: "#35203E",
        ink: "#EBCB9B",
    },
    {
        name: "Kalmi Dates",
        image: "/plates/kalmi.webp",
        bg: "#263B55",
        ink: "#F2D18A",
    },
    {
        name: "Seedless Dates",
        image: "/plates/seedless.webp",
        bg: "#68252B",
        ink: "#F5D99C",
    },
    {
        name: "Sukkari Dates",
        image: "/plates/sukkari.webp",
        bg: "#59402B",
        ink: "#F5D9A0",
    },
];

const WHEEL_STEP = 22.2;
const PLATE_SPIN = 37.8;
const AUTOPLAY_MS = 6000;

// Only -1, 0 and 1 are ever on screen. The rest wait out of view, so that a
// jump of up to three slides (from the dots) still has plates to roll in.
const OFFSETS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

// By distance from the middle. Phones have no room for the side names.
const NAME_OPACITY = ["opacity-100", "opacity-0 md:opacity-100", "opacity-0"];

const mod = (n, m) => ((n % m) + m) % m;

export default function HeroSection() {
    const [position, setPosition] = useState(0);
    const [paused, setPaused] = useState(false);
    const touchX = useRef(null);

    const active = SLIDES[mod(position, SLIDES.length)];

    const next = () => setPosition((p) => p + 1);
    const prev = () => setPosition((p) => p - 1);

    // Preload all images
    useEffect(() => {
        SLIDES.forEach(({ image }) => {
            const img = new Image();
            img.src = image;
        });
    }, []);

    // Auto slide. Depending on `position` restarts the countdown after every
    // change, so a click is never followed straight away by an automatic slide.
    useEffect(() => {
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (paused || reduceMotion) return;

        const timer = setTimeout(() => setPosition((p) => p + 1), AUTOPLAY_MS);
        return () => clearTimeout(timer);
    }, [position, paused]);

    const onKeyDown = (e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
    };

    const onTouchEnd = (e) => {
        if (touchX.current === null) return;

        const distance =
            e.changedTouches[0].clientX - touchX.current;

        touchX.current = null;

        if (Math.abs(distance) > 40) {
            distance < 0 ? next() : prev();
        }
    };

    return (
        <section
            aria-roledescription="carousel"
            aria-label="Vedic Essentials Premium Dates"
            tabIndex={0}
            onKeyDown={onKeyDown}
            // Hold still for keyboard users, but not after a mouse click.
            onFocus={(e) => setPaused(e.target.matches(":focus-visible"))}
            onBlur={() => setPaused(false)}
            onTouchStart={(e) => {
                touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={onTouchEnd}
            className="w-full bg-[#193D30] [container-type:inline-size]"
        >
            <div style={{ backgroundColor: active.bg }}
                className="relative h-[112cqw] touch-pan-y overflow-hidden transition-colors delay-100 duration-700 ease-out [--plate-top:25cqw] [--plate:80cqw] [--wheel:200cqw] motion-reduce:transition-none md:h-[46cqw] md:[--plate-top:12cqw] md:[--plate:38.2cqw] md:[--wheel:120cqw] [--name-x:70cqw] [--name-y:12cqw] md:[--name-x:38.5cqw] md:[--name-y:12.6cqw]"
            >
                {/* Brand */}
                <div className="absolute left-0 right-0 top-[3cqw] z-20 text-center md:top-[5cqw]">
                    <div className="mx-auto mt-[1cqw] flex items-center justify-center gap-[1.5cqw]">
                        <span className="h-px w-[7cqw] bg-[#A4863B]" />
                        <span className="text-[1.8cqw] font-semibold uppercase tracking-[0.3em] text-[#A4863B] md:text-[0.80cqw]">
                            Vedic Essentials
                        </span>
                        <span className="h-px w-[7cqw] bg-[#A4863B]" />
                    </div>
                </div>

                {/* Read out by screen readers. The visible names are below. */}
                <h1 aria-live={paused ? "polite" : "off"} className="sr-only">
                    {active.name}
                </h1>

                {/* Every plate has its own name: small above a side plate, and it
                    grows into the headline as that plate rolls to the middle. */}
                <div aria-hidden="true">
                    {OFFSETS.map((offset) => {
                        const slot = position + offset;
                        const slide = SLIDES[mod(slot, SLIDES.length)];

                        return (
                            <span
                                key={slot}
                                style={{
                                    color: slide.ink,
                                    fontVariationSettings: '"SOFT" 100, "opsz" 144',
                                    transform: `translate(calc(var(--name-x) * ${offset}), calc(var(--name-y) * ${Math.min(Math.abs(offset), 1)})) scale(${offset === 0 ? 1 : 0.2})`,
                                }}
                                className={`pointer-events-none absolute inset-x-0 top-[13.5cqw] z-10 select-none whitespace-nowrap text-center font-['Fraunces',serif] text-[12cqw] font-black leading-none tracking-[-0.04em] transition-[transform,opacity] duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] [word-spacing:0.06em] motion-reduce:transition-none md:top-[7cqw] md:text-[10cqw] ${NAME_OPACITY[Math.min(Math.abs(offset), 2)]}`}
                            >
                                {slide.name}
                            </span>
                        );
                    })}
                </div>

                {/* Plates on the circular wheel */}
                <div aria-hidden="true">
                    {OFFSETS.map((offset) => {
                        const slot = position + offset;
                        const slide = SLIDES[mod(slot, SLIDES.length)];

                        return (
                            <img
                                key={slot}
                                src={slide.image}
                                alt=""
                                draggable={false}
                                style={{
                                    transform: `
                                        translateY(var(--wheel))
                                        rotate(${offset * WHEEL_STEP}deg)
                                        translateY(calc(var(--wheel) * -1))
                                        rotate(${offset * PLATE_SPIN}deg)
                                        scale(${offset === 0 ? 1 : 0.86})
                                    `,
                                    zIndex: offset === 0 ? 20 : 10,
                                }}
                                className="pointer-events-none absolute left-1/2 top-[var(--plate-top)] -ml-[calc(var(--plate)/2)] size-[var(--plate)] max-w-none select-none object-contain drop-shadow-[0_20px_20px_rgba(60,40,15,0.18)] transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] motion-reduce:transition-none"
                            />
                        );
                    })}
                </div>

                {/* Previous */}
                <ArrowButton
                    label="Previous date"
                    onClick={prev}
                    hoverColor={active.bg}
                    className="left-3 md:left-[1.4cqw]"
                >
                    <path d="m15 5-7 7 7 7" />
                </ArrowButton>

                {/* Next */}
                <ArrowButton
                    label="Next date"
                    onClick={next}
                    hoverColor={active.bg}
                    className="right-3 md:right-[1.7cqw]"
                >
                    <path d="m9 5 7 7-7 7" />
                </ArrowButton>

                {/* Dots */}
                <div className="absolute bottom-[5cqw] left-0 right-0 z-30 flex justify-center gap-[1.5cqw] md:bottom-[1cqw]">
                    {SLIDES.map((slide, index) => (
                        <button
                            key={slide.name}
                            type="button"
                            onClick={() => {
                                const current = mod(position, SLIDES.length);
                                const forward = mod(index - current, SLIDES.length);
                                const backward = forward - SLIDES.length;

                                setPosition((p) =>
                                    Math.abs(forward) <= Math.abs(backward)
                                        ? p + forward
                                        : p + backward
                                );
                            }}
                            aria-label={`Show ${slide.name}`}
                            aria-current={
                                mod(position, SLIDES.length) === index
                                    ? "true"
                                    : undefined
                            }
                            className={`relative h-[2.3cqw] cursor-pointer rounded-full before:absolute before:-inset-x-1 before:-inset-y-3 before:content-[''] transition-all duration-500 md:h-[0.65cqw] ${mod(position, SLIDES.length) === index
                                ? "w-[8cqw] bg-[#193D30] md:w-[2.3cqw]"
                                : "w-[2.3cqw] bg-[#A4863B]/50 md:w-[0.65cqw]"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ArrowButton({
    label,
    onClick,
    hoverColor,
    className,
    children,
}) {
    return (
        <button
            type="button"
            aria-label={label}
            onClick={onClick}
            style={{ "--hover": hoverColor }}
            className={`absolute top-[66cqw] z-30 grid size-11 cursor-pointer place-items-center rounded-full bg-[#193D30]/65 text-white backdrop-blur-md transition-colors duration-300 hover:bg-[var(--hover)] hover:text-[#193D30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:top-[29.5cqw] md:size-[max(44px,3.9cqw)] md:-translate-y-1/2 ${className}`}
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-[36%]"
            >
                {children}
            </svg>
        </button>
    );
}
