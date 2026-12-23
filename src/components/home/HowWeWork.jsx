
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowRight,
    ArrowUpRight,
    MapPin,
    Leaf,
    CheckCircle2,
    PackageCheck,
} from "lucide-react";

const workSteps = [
    {
        id: "01",
        title: "Careful Sourcing",
        location: "Premium Date Farms",
        description:
            "We source premium dates from trusted growing regions, focusing on freshness, natural quality and exceptional taste.",
        shortDescription: "From trusted farms to your table.",
        video: "/videos/1.mp4",
        poster: "/images/sourcing-poster.webp",
        color: "#E9EFE6",
        icon: Leaf,
    },
    {
        id: "02",
        title: "Expert Selection",
        location: "Quality Selection Process",
        description:
            "Every batch is carefully selected and inspected to maintain consistency in size, texture, freshness and quality.",
        shortDescription: "Only the finest dates make the cut.",
        video: "/videos/2.mp4",
        poster: "/images/selection-poster.webp",
        color: "#F1EBDD",
        icon: CheckCircle2,
    },
    {
        id: "03",
        title: "Premium Packaging",
        location: "Golden Tree Premium",
        description:
            "Our carefully selected dates are packed thoughtfully to preserve their natural goodness and deliver a premium experience.",
        shortDescription: "Packed with care, delivered with quality.",
        video: "/videos/3.mp4",
        poster: "/images/packaging-poster.webp",
        color: "#E8EEE9",
        icon: PackageCheck,
    },
];

export default function HowWeWork() {
    const [active, setActive] = useState(0);

    const current = workSteps[active];
    const CurrentIcon = current.icon;

    return (
        <section className="relative w-full overflow-hidden bg-[#F8F9F5] py-10 sm:py-12 lg:py-15">
            <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.95fr_1.65fr] lg:gap-10">
                    {/* LEFT CONTENT */}
                    <div className="relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="mb-2 flex items-center gap-3"
                        >
                            <span className="h-px w-8 bg-[#A4863B]" />

                            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#A4863B]">
                                THE VEDIC ESSENTIALS PROCESS
                            </span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="max-w-[480px] font-serif text-[clamp(38px,4vw,58px)] leading-[1.08] tracking-tight text-[#193D30]"
                        >
                            Quality in every step, from farm to table.
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.15 }}
                            className="mt-5 max-w-[400px] text-sm leading-7 text-[#77766D]"
                        >
                            Great dates begin with great care. Discover
                            how we bring together trusted sourcing,
                            careful selection and premium packaging
                            to deliver natural goodness.
                        </motion.p>

                        {/* PROCESS FILTERS */}
                        <div className="mt-5 flex flex-wrap gap-2">

                            {workSteps.map((step, index) => (
                                <button
                                    key={step.id}
                                    onClick={() => setActive(index)}
                                    className={`rounded-full border px-4 py-2 text-[10px] gap-2 flex font-semibold transition-all duration-300 ${active === index
                                        ? "border-[#193D30] bg-[#193D30] text-white"
                                        : "border-[#DCDDD4] bg-white text-[#77766D] hover:border-[#A4863B] hover:text-[#193D30]"
                                        }`}
                                >
                                    {step.title} <ArrowRight size={14} />
                                </button>
                            ))}

                        </div>

                        {/* EXPLORE LINK */}
                        <motion.a
                            href="/about-us"
                            whileHover={{ x: 5 }}
                            className="mt-5 inline-flex items-center gap-3 text-sm font-semibold text-[#193D30]"
                        >
                            Discover Our Process

                            <span className="grid size-10 place-items-center rounded-full bg-[#193D30] text-white">
                                <ArrowRight size={17} />
                            </span>
                        </motion.a>

                    </div>

                    {/* RIGHT VIDEO LAYOUT */}
                    <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[1.35fr_0.95fr] sm:gap-3">

                        {/* LARGE FEATURED VIDEO */}
                        <AnimatePresence mode="wait">

                            <motion.div
                                key={current.id}
                                initial={{
                                    opacity: 0,
                                    scale: 0.97,
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                }}
                                exit={{
                                    opacity: 0,
                                    scale: 0.97,
                                }}
                                transition={{ duration: 0.45 }}
                                className="group relative min-h-[360px] overflow-hidden rounded-2xl bg-[#193D30] sm:min-h-[410px] lg:min-h-[470px]"
                            >

                                <video
                                    key={current.video}
                                    src={current.video}
                                    poster={current.poster}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    preload="metadata"
                                    className="absolute inset-0 size-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                />

                                {/* DARK OVERLAY */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#102E23]/90 via-[#102E23]/10 to-transparent" />


                                {/* TOP LABEL */}
                                <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/30 bg-black/15 px-3 py-2 text-white backdrop-blur-md">

                                    <CurrentIcon size={13} />

                                    <span className="text-[9px] font-bold uppercase tracking-[1.5px]">
                                        {current.title}
                                    </span>

                                </div>


                                {/* VIDEO CONTENT */}
                                <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-7">

                                    <div className="mb-3 flex items-center gap-2 text-[10px] font-medium text-white/80">

                                        <MapPin size={13} />

                                        {current.location}

                                    </div>

                                    <h3 className="max-w-[390px] font-serif text-2xl leading-tight sm:text-3xl">
                                        {current.shortDescription}
                                    </h3>

                                    <p className="mt-2 max-w-[370px] text-[11px] leading-5 text-white/75">
                                        {current.description}
                                    </p>

                                </div>


                                {/* STEP NUMBER */}
                                <span className="absolute right-5 top-5 font-serif text-3xl text-white/80">
                                    {current.id}
                                </span>

                            </motion.div>

                        </AnimatePresence>


                        {/* TWO SMALL VIDEOS */}
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:grid-rows-2">

                            {workSteps.map((step, index) => {

                                if (index === active) return null;

                                return (
                                    <motion.button
                                        key={step.id}
                                        onClick={() => setActive(index)}
                                        whileHover={{ y: -3 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="group relative min-h-[175px] overflow-hidden rounded-xl bg-[#193D30] text-left sm:min-h-0"
                                    >

                                        {/* VIDEO */}
                                        <video
                                            src={step.video}
                                            poster={step.poster}
                                            autoPlay
                                            muted
                                            loop
                                            playsInline
                                            preload="metadata"
                                            className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />


                                        {/* OVERLAY */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#102E23]/90 via-transparent to-black/10" />


                                        {/* CONTENT */}
                                        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">

                                            <span className="mb-1 block text-[9px] font-bold uppercase tracking-widest text-[#E3D39B]">
                                                STEP {step.id}
                                            </span>

                                            <h3 className="max-w-[160px] text-xs font-semibold leading-5 text-white sm:text-sm">
                                                {step.title}
                                            </h3>

                                            <p className="mt-1 text-[9px] text-white/75">
                                                {step.shortDescription}
                                            </p>

                                        </div>


                                        {/* ARROW */}
                                        <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-white text-[#193D30] transition-transform duration-300 group-hover:rotate-45">
                                            <ArrowUpRight size={15} />
                                        </span>

                                    </motion.button>
                                );
                            })}

                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
