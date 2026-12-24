
"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";

const stats = [
    { value: 15, suffix: "+", label: "Years of Experience" },
    { value: 25, suffix: "+", label: "Date Varieties" },
    { value: 100, suffix: "%", label: "Quality Commitment" },
];

export default function AboutSection() {
    const sectionRef = useRef(null);
    const counterRefs = useRef([]);

    const isInView = useInView(sectionRef, {
        once: true,
        amount: 0.3,
    });

    useEffect(() => {
        if (!isInView) return;

        const ctx = gsap.context(() => {
            counterRefs.current.forEach((element, index) => {
                if (!element) return;

                const counter = { value: 0 };

                gsap.to(counter, {
                    value: stats[index].value,
                    duration: 2,
                    ease: "power2.out",
                    onUpdate: () => {
                        element.textContent =
                            Math.round(counter.value) +
                            stats[index].suffix;
                    },
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, [isInView]);

    return (
        <section
            ref={sectionRef}
            className="relative w-full overflow-hidden bg-white text-[#353535] border-y border-gray-200"
        >
            <div className="mx-auto grid min-h-[600px] max-w-[1600px] grid-cols-1 items-center gap-12 px-6 py-12 sm:px-10 md:px-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-20 lg:py-15">

                {/* LEFT CONTENT */}
                <div className="relative z-10">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="mb-5 flex items-center gap-4"
                    >
                        <span className="h-px w-9 bg-[#B99A4A]" />

                        <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#A4863B]">
                            A PARTNER FOR YOUR NEXT MILESTONE
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.9,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="max-w-[800px] font-serif text-[clamp(42px,5.5vw,78px)] leading-[1] tracking-[-1px] text-[#193D30]"
                    >
                        From nature's
                        <br />
                        finest to your
                        <br />
                        table.
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="mt-5 max-w-[590px] text-sm leading-7 text-[#77766D] md:text-base"
                    >
                        At Golden Tree Premium, we believe great quality
                        begins at the source. We bring together carefully
                        selected dates, trusted sourcing and a commitment
                        to delivering natural goodness in every pack.
                    </motion.p>

                    <motion.a
                        href="/about-us"
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        whileHover={{ y: -3 }}
                        className="mt-5 inline-flex items-center gap-4 bg-[#193D30] px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#A4863B]"
                    >
                        Discover Our Story
                        <ArrowUpRight size={16} />
                    </motion.a>

                    {/* Animated Counters */}
                    <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#E8E5DC] pt-2 sm:gap-8">

                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.6,
                                    delay: 0.3 + index * 0.15,
                                }}
                            >
                                <div
                                    ref={(el) =>
                                        (counterRefs.current[index] = el)
                                    }
                                    className="font-serif text-3xl text-[#A4863B] sm:text-4xl lg:text-5xl"
                                >
                                    0{stat.suffix}
                                </div>

                                <p className="mt-3 max-w-[200px] text-[8px] font-semibold uppercase leading-5 tracking-[1.2px] text-[#77766D] sm:text-[10px]">
                                    {stat.label}
                                </p>
                            </motion.div>
                        ))}

                    </div>
                </div>

                {/* RIGHT IMAGE */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 1,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative flex min-h-[380px] items-center justify-center md:min-h-[480px] lg:min-h-[530px]"
                >

                    {/* Decorative Frame */}
                    <div className="absolute -bottom-2 right-0 h-[90%] w-[98%] rounded-sm border-b-[20px] border-r-[20px] border-[#E5E1D5]" />

                    {/* Image */}
                    <div className="relative z-10 mr-5 mt-5 h-[370px] w-full overflow-hidden md:h-[460px] lg:h-[500px]">

                        <motion.img
                            src="/about-us.webp"
                            alt="Golden Tree Premium Dates"
                            className="h-full w-full object-cover"
                            whileHover={{ scale: 1.04 }}
                            transition={{ duration: 0.8 }}
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#193D30]/20 to-transparent" />

                    </div>

                    {/* Floating Label */}
                    <div className="absolute bottom-2 left-0 z-20 bg-[#193D30] px-5 py-4 text-white md:bottom-5">
                        <span className="block text-[9px] font-bold uppercase tracking-[2px] text-[#D5C38B]">
                            Vedic Essentails
                        </span>

                        <span className="mt-1 block font-serif text-xl">
                            Premium Quality
                        </span>
                    </div>

                </motion.div>

            </div>
        </section>
    );
}
