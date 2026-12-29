
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const DAYS = [
    {
        day: "Monday",
        name: "Ajwa Dates",
        arabic: "عجوة",
        description:
            "Black, soft and gently sweet, with a hint of prune. The famous date of Madinah, Saudi Arabia.",
        image: "/plates/ajwa.webp",
        slug: "ajwa-dates",
        button: "Shop Ajwa dates",
    },
    {
        day: "Tuesday",
        name: "Fard Dates",
        arabic: "فرد",
        description:
            "Rich, smooth and naturally sweet. A delicious date with a soft bite and caramel-like flavour.",
        image: "/plates/Fard.webp",
        slug: "fard-dates",
        button: "Shop Fard dates",
    },
    {
        day: "Wednesday",
        name: "Chocolate Dates",
        arabic: "شوكولاتة",
        description:
            "A delightful combination of premium dates and chocolate, made for your sweetest moments.",
        image: "/plates/coco-dates.webp",
        slug: "chocolate-dates",
        button: "Shop chocolate dates",
    },
    {
        day: "Thursday",
        name: "Kalmi Dates",
        arabic: "كالمي",
        description:
            "Naturally delicious, beautifully textured and full of traditional date flavour.",
        image: "/plates/kalmi.webp",
        slug: "kalmi-dates",
        button: "Shop Kalmi dates",
    },
    {
        day: "Friday",
        name: "Seedless Dates",
        arabic: "تمر بدون نوى",
        description:
            "Convenient, soft and naturally sweet. Enjoy delicious dates without the seed.",
        image: "/plates/seedless.webp",
        slug: "seedless-dates",
        button: "Shop seedless dates",
    },
    {
        day: "Saturday",
        name: "Sukkari Dates",
        arabic: "سكري",
        description:
            "Known for their delicate sweetness and soft texture, a naturally indulgent treat.",
        image: "/plates/sukkari.webp",
        slug: "sukkari-dates",
        button: "Shop Sukkari dates",
    },
    {
        day: "Sunday",
        name: "Premium Dates",
        arabic: "تمر فاخر",
        description:
            "Make your Sunday special with a handpicked selection of delicious premium dates.",
        image: "/plates/ajwa.webp",
        slug: "our-products",
        button: "Explore all dates",
    },
];

export default function ChooseDateSection() {
    const [active, setActive] = useState(0);
    const selected = DAYS[active];

    const changeDay = (index) => {
        setActive((index + DAYS.length) % DAYS.length);
    };

    return (
        <section className="relative overflow-hidden bg-[#781D27] py-10 text-[#FFF5DC] md:py-15">
            {/* Background details */}
            <div className="pointer-events-none absolute -right-40 top-10 h-[450px] w-[450px] rounded-full bg-[#A83B36]/20 blur-[100px]" />
            <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#3D1019]/30 blur-[100px]" />

            <div className="relative mx-auto max-w-[1320px] px-5 md:px-10">
                {/* Main content */}
                <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
                    {/* Left content */}
                    <div className="relative z-10">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#E8BD68]"
                        >
                            A little sweetness every day
                        </motion.p>

                        <motion.h2
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-[clamp(4rem,8vw,7.5rem)] font-semibold leading-[0.83] tracking-[-0.055em]"
                        >
                            Pick
                            <br />
                            a date.
                        </motion.h2>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selected.day}
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.35 }}
                                className="mt-8"
                            >
                                <div className="flex flex-wrap items-center gap-4">
                                    <h3 className="text-3xl font-bold md:text-4xl">
                                        {selected.day} is for {selected.name.replace(" Dates", "")}.
                                    </h3>
                                    <span className="text-2xl font-semibold text-[#E9BC62]">
                                        {selected.arabic}
                                    </span>
                                </div>

                                <p className="mt-2 max-w-[570px] text-base leading-6 text-[#FFF1E0]/90 md:text-lg">
                                    {selected.description}
                                </p>
                            </motion.div>
                        </AnimatePresence>

                        <div className="mt-6 flex flex-wrap items-center gap-7">
                            <motion.a
                                key={selected.slug}
                                href={
                                    selected.slug === "our-products"
                                        ? "/our-products"
                                        : `/${selected.slug}`
                                }
                                whileHover={{ scale: 1.04, y: -3 }}
                                whileTap={{ scale: 0.97 }}
                                className="inline-flex items-center gap-3 rounded-lg bg-[#EFC15E] px-8 py-4 text-sm font-bold text-[#2D2014] shadow-lg shadow-black/10 transition"
                            >
                                {selected.button}
                                <ArrowUpRight size={18} />
                            </motion.a>

                            <a
                                href="/our-products"
                                className="border-b border-[#FFF5DC] pb-1 text-sm font-semibold transition hover:text-[#EFC15E] hover:border-[#EFC15E]"
                            >
                                See all date varieties
                            </a>
                        </div>
                    </div>

                    {/* Animated main plate */}
                    <div className="relative flex min-h-[330px] items-center justify-center md:min-h-[500px]">
                        {/* <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                                duration: 100,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="absolute h-[75%] w-[75%] rounded-full border border-[#EFC15E]/20"
                        />

                        <motion.div
                            animate={{ scale: [1, 1.025, 1] }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="absolute h-[65%] w-[65%] rounded-full bg-[#E9B958]/10 blur-3xl"
                        /> */}


                        <AnimatePresence mode="wait" custom={active}>
                            <motion.div
                                key={active}
                                custom={active}
                                initial={{
                                    opacity: 0,
                                    x: 450,
                                    rotate: 100,
                                    scale: 0.55,
                                }}
                                animate={{
                                    opacity: 1,
                                    x: 0,
                                    rotate: 0,
                                    scale: 1,
                                }}
                                exit={{
                                    opacity: 0,
                                    x: -180,
                                    rotate: -55,
                                    scale: 0.75,
                                }}
                                transition={{
                                    x: {
                                        duration: 0.9,
                                        ease: [0.16, 1, 0.3, 1],
                                    },
                                    rotate: {
                                        duration: 0.9,
                                        ease: [0.16, 1, 0.3, 1],
                                    },
                                    scale: {
                                        duration: 0.8,
                                        ease: "easeOut",
                                    },
                                    opacity: {
                                        duration: 0.45,
                                    },
                                }}
                                className="relative z-10 h-[330px] w-full max-w-[510px] md:h-[480px]"
                            >
                                <motion.div
                                    animate={{ rotate: [0, 3, -3, 0] }}
                                    transition={{
                                        duration: 6,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                    className="relative h-full w-full"
                                >
                                    <Image
                                        src={selected.image}
                                        alt={selected.name}
                                        fill
                                        unoptimized
                                        priority
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        className="object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.3)]"
                                    />
                                </motion.div>
                            </motion.div>
                        </AnimatePresence>


                        {/* Plate navigation */}
                        <div className="absolute bottom-0 right-0 z-20 flex gap-3">
                            <button
                                onClick={() => changeDay(active - 1)}
                                aria-label="Previous date"
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EFC15E]/50 transition hover:bg-[#EFC15E] hover:text-[#38151A]"
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <button
                                onClick={() => changeDay(active + 1)}
                                aria-label="Next date"
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EFC15E]/50 transition hover:bg-[#EFC15E] hover:text-[#38151A]"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Weekday selector */}
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative z-20 mt-12 rounded-2xl bg-[#FFF9E9] p-3 shadow-2xl shadow-black/20 md:mt-8 md:p-2"
                >
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                        {DAYS.map((item, index) => (
                            <motion.button
                                key={item.day}
                                onClick={() => changeDay(index)}
                                whileHover={{ y: -5 }}
                                whileTap={{ scale: 0.96 }}
                                className={`group relative overflow-hidden rounded-xl px-2 py-2 text-center transition-colors duration-300 ${active === index
                                    ? "bg-[#781D27] text-[#FFF5DC]"
                                    : "bg-transparent text-[#263A30] hover:bg-[#F2E9D6]"
                                    }`}
                            >
                                <span className="relative z-10 block text-sm font-semibold">
                                    {item.day}
                                </span>

                                <motion.div
                                    animate={{
                                        scale: active === index ? 1 : 0.88,
                                        rotate: active === index ? 0 : -5,
                                        y: active === index ? 0 : 5,
                                    }}
                                    transition={{ duration: 0.4 }}
                                    className="relative mx-auto mt-3 h-[105px] w-full max-w-[135px]"
                                >
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        unoptimized
                                        sizes="140px"
                                        className="object-contain drop-shadow-md transition duration-300 group-hover:drop-shadow-xl"
                                    />
                                </motion.div>

                                <span
                                    className={`mt-2 block text-xs font-semibold ${active === index
                                        ? "text-[#EFC15E]"
                                        : "text-[#6D5A42]"
                                        }`}
                                >
                                    {item.name}
                                </span>

                                {active === index && (
                                    <motion.div
                                        layoutId="active-date-indicator"
                                        className="absolute bottom-0 left-1/2 h-1 w-12 -translate-x-1/2 rounded-full bg-[#EFC15E]"
                                    />
                                )}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
