
"use client";

import { useEffect, useRef, useState } from "react";
import {
    ChevronLeft,
    ChevronRight,
    ArrowUpRight,
} from "lucide-react";

const PLATES = [
    "/plates/ajwa.webp",
    "/plates/Fard.webp",
    "/plates/coco-dates.webp",
    "/plates/kalmi.webp",
    "/plates/seedless.webp",
    "/plates/sukkari.webp",
];

const DATE_CATEGORIES = [
    {
        name: "Ajwa Dates",
        image: "/products/Ajwa-Dates.webp",
    },
    {
        name: "Cocolate Dates",
        image: "/products/coco-dates.webp",
    },
    {
        name: "Seedless Dates",
        image: "/products/seedless-dates.webp",
    },
    {
        name: "Zahidi Dates",
        image: "/products/zahidi.webp",
    },
    {
        name: "Arabian Dates",
        image: "/products/arabian-dates.webp",
    },
    {
        name: "Kimia Dates",
        image: "/products/Kimia-Gold.webp",
    },
    {
        name: "Medjoul Dates",
        image: "/products/Medjoul-Dates.webp",
    },
    {
        name: "Fard Dates",
        image: "/products/fard.webp",
    },
    {
        name: "Safawi Dates",
        image: "/products/Safawi-Dates.webp",
    },
    {
        name: "Noor Dates",
        image: "/products/noor-dates.webp",
    },
];

const ORBIT_TURN = 180;
const ORBIT_REST = 17;
const PLATE_SPIN = -1.5;
const FOLLOW_SPEED = 7;

export default function CtaSection({
    kicker = "Pick your favourite",
    title = "Sweet",
    accent = "tooth?",
    buttonText = "Shop all dates",
    buttonHref = "/our-products",
    note = "Ajwa, Fard, Kalmi, Sukkari and more",
}) {
    const panelRef = useRef(null);
    const ringRef = useRef(null);

    const [slideIndex, setSlideIndex] = useState(0);
    const [visibleSlides, setVisibleSlides] = useState(5);

    const maxSlide = Math.max(
        0,
        DATE_CATEGORIES.length - visibleSlides
    );

    // Responsive slider
    useEffect(() => {
        const updateSlides = () => {
            setVisibleSlides(
                window.innerWidth < 640 ? 2 : 5
            );
            setSlideIndex(0);
        };

        updateSlides();
        window.addEventListener("resize", updateSlides);

        return () =>
            window.removeEventListener("resize", updateSlides);
    }, []);

    // Automatic category slider
    useEffect(() => {
        const timer = setInterval(() => {
            setSlideIndex((prev) =>
                prev >= maxSlide ? 0 : prev + 1
            );
        }, 4000);

        return () => clearInterval(timer);
    }, [maxSlide]);

    const nextSlide = () => {
        setSlideIndex((prev) =>
            prev >= maxSlide ? 0 : prev + 1
        );
    };

    const prevSlide = () => {
        setSlideIndex((prev) =>
            prev <= 0 ? maxSlide : prev - 1
        );
    };

    // Scroll-controlled circular plate animation
    useEffect(() => {
        const panel = panelRef.current;
        const ring = ringRef.current;

        if (!panel || !ring) return;

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let angle = null;
        let frame = 0;
        let lastTime = 0;

        const targetAngle = () => {
            if (reduceMotion.matches) return ORBIT_REST;

            const { top, height } =
                panel.getBoundingClientRect();

            const view = window.innerHeight;

            const progress = Math.min(
                1,
                Math.max(
                    0,
                    (view - top) / (view + height)
                )
            );

            return (
                ORBIT_REST +
                (progress - 0.5) * ORBIT_TURN
            );
        };

        const tick = (time) => {
            const target = targetAngle();

            const seconds = Math.min(
                (time - lastTime) / 1000,
                0.05
            );

            lastTime = time;

            angle +=
                (target - angle) *
                (1 - Math.exp(-FOLLOW_SPEED * seconds));

            const settled =
                Math.abs(target - angle) < 0.02;

            if (settled) angle = target;

            ring.style.setProperty(
                "--orbit",
                `${angle}deg`
            );

            frame = settled
                ? 0
                : requestAnimationFrame(tick);
        };

        const wake = () => {
            if (frame) return;

            lastTime = performance.now();
            frame = requestAnimationFrame(tick);
        };

        angle = targetAngle();

        ring.style.setProperty(
            "--orbit",
            `${angle}deg`
        );

        window.addEventListener("scroll", wake, {
            passive: true,
        });

        window.addEventListener("resize", wake);

        reduceMotion.addEventListener("change", wake);

        return () => {
            cancelAnimationFrame(frame);

            window.removeEventListener("scroll", wake);
            window.removeEventListener("resize", wake);

            reduceMotion.removeEventListener(
                "change",
                wake
            );
        };
    }, []);

    return (
        <section className="w-full bg-[#193D30] [container-type:inline-size]">
            <div
                ref={panelRef}
                className="relative flex h-[190cqw] items-center justify-center overflow-hidden bg-[#F5EBDD] [--plate:36cqw] [--ring:75cqw] md:h-[50cqw] md:[--plate:15.2cqw] md:[--ring:38.9cqw]"
            >
                {/* Decorative leaves */}
                <Leaves />

                {/* Circular plate ring */}
                <div
                    ref={ringRef}
                    aria-hidden="true"
                    style={{
                        "--orbit": `${ORBIT_REST}deg`,
                    }}
                    className="pointer-events-none absolute left-1/2 top-[31cqw] md:top-1/2"
                >
                    {PLATES.map((image, index) => {
                        const start =
                            (360 / PLATES.length) * index;

                        return (
                            <img
                                key={image}
                                src={image}
                                alt=""
                                draggable={false}
                                style={{
                                    transform: `
                                        rotate(calc(var(--orbit) + ${start}deg))
                                        translateX(var(--ring))
                                        rotate(calc(var(--orbit) * ${PLATE_SPIN - 1} - ${start}deg))
                                    `,
                                }}
                                className="absolute -left-[calc(var(--plate)/2)] -top-[calc(var(--plate)/2)] size-[var(--plate)] max-w-none select-none object-contain drop-shadow-[0_0_14px_rgba(60,40,15,0.28)]"
                            />
                        );
                    })}
                </div>

                {/* Main content */}
                <div className="relative z-10 flex w-full flex-col items-center px-4 pt-[3cqw] text-center md:pt-0">

                    {/* Kicker */}
                    <p className="-rotate-[4deg] font-['Pacifico',cursive] text-[5.6cqw] leading-[1.6] text-[#821E25] md:text-[2.1cqw]">
                        {kicker}
                    </p>

                    {/* CTA heading */}
                    <h2 className="mt-[1cqw] flex items-baseline gap-[0.22em] whitespace-nowrap text-[14.5cqw] leading-none md:mt-0 md:text-[10cqw]">
                        <span
                            style={{
                                fontVariationSettings:
                                    '"SOFT" 100, "opsz" 144',
                            }}
                            className="font-['Fraunces',serif] font-black tracking-[-0.03em] text-[#193D30]"
                        >
                            {title}
                        </span>

                        <span className="font-['Pacifico',cursive] text-[0.92em] text-[#821E25]">
                            {accent}
                        </span>
                    </h2>

                    {/* Date category slider */}
                    <div className="relative z-20 mt-[6cqw] w-full max-w-[1200px] md:mt-[3cqw]">

                        <div className="overflow-hidden px-1 py-3">
                            <div
                                className="flex items-stretch transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                                style={{
                                    transform: `translateX(-${slideIndex *
                                        (100 / visibleSlides)
                                        }%)`,
                                }}
                            >
                                {DATE_CATEGORIES.map(
                                    (category, index) => (
                                        <div
                                            key={category.name}
                                            className="shrink-0 px-2"
                                            style={{
                                                width: `${100 / visibleSlides
                                                    }%`,
                                            }}
                                        >
                                            <a
                                                href="/our-products"
                                                className="group flex h-full flex-col items-center"
                                            >
                                                <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-2xl border border-[#D9BC72]/40 bg-white/80 p-3 shadow-sm transition-all duration-500 group-hover:-translate-y-2 group-hover:border-[#A4863B] group-hover:shadow-lg sm:p-4">

                                                    <img
                                                        src={category.image}
                                                        alt={category.name}
                                                        loading="lazy"
                                                        draggable="false"
                                                        className={`h-full w-full object-contain drop-shadow-[0_10px_10px_rgba(0,0,0,0.12)] transition-transform duration-500 group-hover:scale-110`}
                                                    />
                                                </div>

                                                <h3 className="mt-1 text-center font-serif text-sm font-semibold text-[#193D30] sm:text-base">
                                                    {category.name}
                                                </h3>

                                                <span className="mt-1 flex items-center gap-1 text-[9px] font-semibold uppercase tracking-widest text-[#A4863B]">
                                                    Explore
                                                    <ArrowUpRight
                                                        size={12}
                                                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                                    />
                                                </span>
                                            </a>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>

                        {/* Slider navigation */}
                        <div className="mt-3 flex items-center justify-center gap-4">

                            <button
                                type="button"
                                onClick={prevSlide}
                                aria-label="Previous dates"
                                className="grid size-9 place-items-center rounded-full border border-[#193D30]/30 text-[#193D30] transition hover:bg-[#193D30] hover:text-white"
                            >
                                <ChevronLeft size={17} />
                            </button>

                            <div className="flex items-center gap-1.5">
                                {DATE_CATEGORIES.map(
                                    (category, index) => (
                                        <button
                                            key={category.name}
                                            type="button"
                                            onClick={() =>
                                                setSlideIndex(
                                                    Math.min(
                                                        index,
                                                        maxSlide
                                                    )
                                                )
                                            }
                                            aria-label={`Show ${category.name}`}
                                            className={`h-1.5 rounded-full transition-all duration-300 ${index >= slideIndex &&
                                                index <
                                                slideIndex +
                                                visibleSlides
                                                ? "w-6 bg-[#A4863B]"
                                                : "w-1.5 bg-[#193D30]/25"
                                                }`}
                                        />
                                    )
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={nextSlide}
                                aria-label="Next dates"
                                className="grid size-9 place-items-center rounded-full bg-[#193D30] text-white transition hover:bg-[#821E25]"
                            >
                                <ChevronRight size={17} />
                            </button>
                        </div>
                    </div>

                    {/* Main CTA button */}
                    <a
                        href={buttonHref}
                        className="mt-[5cqw] inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#193D30] px-8 text-sm font-semibold text-[#F5EBDD] transition-colors duration-300 hover:bg-[#821E25] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#193D30] md:mt-[2cqw] md:min-h-[max(48px,4.7cqw)] md:px-[max(28px,2.7cqw)] md:text-[max(15px,1.3cqw)]"
                    >
                        {buttonText}
                        <ArrowUpRight size={17} />
                    </a>
                </div>
            </div>
        </section>
    );
}

function Leaves() {
    const leaf = "absolute overflow-visible fill-[#193D30]";

    return (
        <div aria-hidden="true">
            <svg
                viewBox="0 0 158 262"
                className={`${leaf} left-0 top-0 w-[27cqw] md:w-[11.5cqw]`}
            >
                <path d="M0 0H108C150 66 180 172 154 262 84 232 22 176 0 98Z" />
            </svg>

            <svg
                viewBox="0 0 236 136"
                className={`${leaf} right-[8cqw] top-0 w-[34cqw] md:right-[9cqw] md:w-[14.8cqw]`}
            >
                <path d="M4 0H232C236 76 188 136 118 136 48 136 0 78 4 0Z" />
            </svg>

            <svg
                viewBox="0 0 142 272"
                className={`${leaf} bottom-[4cqw] right-0 w-[24cqw] md:bottom-[2.2cqw] md:w-[8.9cqw]`}
            >
                <path d="M142 0V172C104 222 56 254 12 272-22 158 32 46 142 0Z" />
            </svg>

            <svg
                viewBox="0 0 116 90"
                className={`${leaf} bottom-0 left-[46cqw] w-[18cqw] md:left-[49.3cqw] md:w-[7.3cqw]`}
            >
                <path d="M12 90C28 68 18 52 4 36-6 18 6 2 30 0 84 0 118 40 114 90Z" />
            </svg>
        </div>
    );
}
