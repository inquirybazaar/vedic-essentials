
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const stages = [
    {
        name: "About Us",
        description: "Vedic brings you a thoughtfully selected collection of premium dates, celebrating natural taste, quality and the goodness.",
        color: "#CDE1A1",
        image: "/Kimia Date Palm Cluster.webp",
        fruit: "#72932F",
        size: "h-[105px] w-[62px]",
        shape: "rounded-[48%_48%_45%_45%]",
        top: "#A8A64B",
    },
    {
        name: "Our Mission",
        description: "We believe premium dates deserve thoughtful selection, careful presentation and an experience that reflects their natural goodness.",
        color: "#F8DC79",
        image: "/Glossy Red Dates on Palm Fronds.webp",
        fruit: "#E9A00D",
        size: "h-[155px] w-[100px]",
        shape: "rounded-[48%_48%_45%_45%]",
        top: "#9C681B",
    },
    {
        name: "Our Vision",
        description: "We believe premium dates deserve thoughtful selection, careful presentation and an experience that reflects their natural goodness.",
        color: "#EAA253",
        image: "/Glossy Dark Dates on Palm Branch.webp",
        fruit: "#C76C13",
        size: "h-[145px] w-[94px]",
        shape: "rounded-[48%_48%_45%_45%]",
        top: "#8B521C",
    },
];

function DateIllustration({ stage, index }) {
    return (
        <div className="relative flex h-full flex-col justify-between overflow-hidden px-4 pb-7 pt-0 sm:px-5 md:px-6">
            {/* Hanging stem */}
            <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="absolute left-1/2 top-0 h-[22%] w-[5px] origin-top -translate-x-1/2"
                style={{ backgroundColor: index === 0 ? "#899C3C" : "#A16B19" }}
            />

            {/* Date illustration */}
            <div className="relative flex flex-1 items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, y: -35, rotate: -12 }}
                    whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 0.8,
                        delay: index * 0.15 + 0.15,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -9, rotate: 4 }}
                    className={`relative ${stage.size} ${stage.shape} shadow-[inset_-12px_-10px_15px_rgba(0,0,0,0.13),inset_8px_5px_12px_rgba(255,255,255,0.2)]`}
                    style={{ backgroundColor: stage.fruit }}
                >
                    {/* Highlight */}
                    <div className="absolute left-[17%] top-[18%] h-[45%] w-[10px] rounded-full bg-white/35 blur-[1px]" />

                    {/* Date top */}
                    <div
                        className="absolute -top-[8px] left-1/2 h-[17px] w-[55%] -translate-x-1/2 rounded-[50%]"
                        style={{ backgroundColor: stage.top }}
                    />

                    {/* Rutab colour transition */}
                    {index === 2 && (
                        <div className="absolute bottom-0 h-[48%] w-full rounded-b-[45%] bg-[#813717]" />
                    )}

                    {/* Natural date texture */}
                    {index === 3 && (
                        <div className="absolute inset-0 rounded-[inherit] opacity-30"
                            style={{
                                backgroundImage:
                                    "repeating-linear-gradient(110deg, transparent 0px, transparent 12px, #C68A50 14px, transparent 17px)",
                            }}
                        />
                    )}

                    {index !== 0 && (
                        <div className="absolute bottom-[18%] left-[28%] h-[35%] w-[7px] rotate-12 rounded-full bg-white/10" />
                    )}
                </motion.div>
            </div>

            {/* Stage text */}
            <div className="relative z-10">
                <h3 className="text-[25px] font-bold leading-tight text-[#24180F] md:text-[30px]">
                    {stage.name}
                </h3>
                <p className="mt-2 max-w-[190px] text-[13px] leading-[1.5] text-[#302719] md:text-[15px]">
                    {stage.description}
                </p>
            </div>
        </div>
    );
}

export default function DateJourneySection() {
    return (
        <section className="w-full overflow-hidden bg-white">
            {/* Intro */}
            <div className="mx-auto grid max-w-[1720px] items-center gap-8 px-6 py-8 md:grid-cols-[1.65fr_0.65fr] md:px-12 md:py-10 lg:gap-16 lg:px-20">
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="max-w-[950px] text-[clamp(3rem,6vw,7rem)] font-bold leading-[0.9] tracking-[-0.045em] text-[#801D2B]">
                        From nature’s
                        <br />
                        finest to your table.
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 35 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                    className="max-w-[410px] md:ml-auto"
                >
                    <p className="text-xs leading-[1.65] text-[#263B32] md:text-sm">
                        At Golden Tree Premium, we believe great quality begins at the
                        source. We bring together carefully selected dates, trusted
                        sourcing and a commitment to delivering natural goodness in
                        every pack.
                    </p>

                    <Link
                        href="/about-us"
                        className="mt-7 inline-flex items-center justify-center rounded-lg bg-[#801D2B] px-6 py-3 text-[16px] font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#641722]"
                    >
                        Discover our story
                    </Link>
                </motion.div>
            </div>

            {/* Panoramic date journey */}
            <div className="grid min-h-[500px] grid-cols-1 overflow-hidden sm:min-h-[500px] md:min-h-0 md:grid-cols-[25.5%_49%_25.5%]">
                {/* Date palm farm */}
                <motion.div
                    initial={{ opacity: 0, scale: 1.08 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1 }}
                    className="relative min-h-[320px] overflow-hidden md:min-h-[470px] lg:min-h-[560px]"
                >
                    <Image
                        src="/3.webp"
                        alt="Date palm trees growing dates on the farm"
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 26vw"
                        className="object-cover transition-transform duration-[1800ms] hover:scale-105"
                    />
                </motion.div>

                {/* Four growth stages */}
                <div className="grid min-h-[400px] grid-cols-2 sm:grid-cols-3 md:min-h-[470px] lg:min-h-[500px]">
                    {stages.map((stage, index) => (
                        <motion.div
                            key={stage.name}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: index * 0.12 }}
                            style={{ backgroundColor: stage.color }}
                            className="flex flex-col items-start overflow-hidden"
                        >
                            {/* Stage image */}
                            <div className="flex w-full flex-1 items-start justify-start overflow-hidden">
                                <img
                                    src={stage.image}
                                    alt={`${stage.name} date growth stage`}
                                    className="h-full max-h-[300px] w-full object-cover transition-transform duration-500 hover:scale-110"
                                    loading="lazy"
                                />
                            </div>

                            {/* Stage name */}
                            <div className="text-center px-3 py-5">
                                <h3 className="text-2xl font-bold text-[#193D30] lg:text-3xl">
                                    {stage.name}
                                </h3>

                                <p className="mt-2 max-w-[220px] text-sm text-[#193D30]/80">
                                    {stage.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Premium dates photograph */}
                <motion.div
                    initial={{ opacity: 0, scale: 1.08 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1 }}
                    className="relative min-h-[320px] overflow-hidden md:min-h-[470px] lg:min-h-[560px]"
                >
                    <Image
                        src="/about-us.webp"
                        alt="Premium dates served in a decorative golden bowl"
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 26vw"
                        className="object-cover transition-transform duration-[1800ms] hover:scale-105"
                    />
                </motion.div>
            </div>
        </section>
    );
}
