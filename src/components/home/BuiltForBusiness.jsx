
"use client";

import { motion } from "framer-motion";
import {
    Search,
    FileText,
    Package,
    ArrowUpRight,
    Sparkles,
    ShieldCheck,
} from "lucide-react";

const features = [
    {
        number: "01",
        category: "SOURCING",
        title: "Product selection",
        description:
            "Discuss origin, grade, size and product formats to match your application.",
        icon: Search,
    },
    {
        number: "02",
        category: "COMMERCIAL",
        title: "Bulk quotations",
        description:
            "Share your volume and delivery needs for a requirement-led quotation.",
        icon: FileText,
    },
    {
        number: "03",
        category: "PACK FORMATS",
        title: "Packaging options",
        description:
            "Explore suitable bulk, food-service and retail-ready pack formats.",
        icon: Package,
    },
    {
        number: "04",
        category: "DISTRIBUTION",
        title: "Channel partnerships",
        description:
            "Connect with our team about distribution and recurring supply needs.",
        icon: ArrowUpRight,
    },
    {
        number: "05",
        category: "BRANDING",
        title: "Private label",
        description:
            "Discuss your brand brief, product range and packaging requirements.",
        icon: Sparkles,
    },
    {
        number: "06",
        category: "ASSURANCE",
        title: "Quality information",
        description:
            "Request relevant product specifications and available quality documents.",
        icon: ShieldCheck,
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
};

export default function BuiltForBusiness() {
    return (
        <section className="relative w-full overflow-hidden bg-white py-10 sm:py-12 lg:py-15">
            <div className="mx-auto max-w-[1450px] px-5 sm:px-10 lg:px-16">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                    {/* LEFT IMAGE COLLAGE */}
                    <motion.div
                        initial={{ opacity: 0, x: -35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9 }}
                        className="relative mx-auto min-h-[440px] w-full max-w-[620px] sm:min-h-[540px]"
                    >
                        {/* Decorative Palm Tree */}
                        <motion.img
                            src="https://img.magnific.com/free-vector/tropical-palm-trees-isolated-island_1308-165391.jpg?semt=ais_hybrid&w=740&q=80"
                            alt=""
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            className="pointer-events-none absolute -left-[18%] -bottom-[8%] z-0 h-[65%] w-[40%] object-cover mix-blend-multiply"
                        />

                        {/* Top Left Image - Date Palm Farm */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            transition={{ duration: 0.4 }}
                            className="absolute left-[4%] top-5 z-10 h-[190px] w-[49%] overflow-hidden rounded-[24px] border-[3px] border-white bg-white shadow-sm sm:h-[245px] sm:rounded-[30px]"
                        >
                            <img
                                src="/3.webp"
                                alt="Date palm farm"
                                className="h-full w-full object-cover"
                            />
                        </motion.div>

                        {/* Top Right Image - Premium Dates */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            transition={{ duration: 0.4 }}
                            className="absolute right-[2%] top-[12%] z-10 h-[160px] w-[42%] overflow-hidden rounded-[24px] border-[3px] border-white bg-white shadow-sm sm:h-[205px] sm:rounded-[30px]"
                        >
                            <img
                                src="/2.webp"
                                alt="Premium dates in a bowl"
                                className="h-full w-full object-cover"
                            />
                        </motion.div>

                        {/* Bottom Large Image */}
                        <motion.div
                            whileHover={{ scale: 1.015 }}
                            transition={{ duration: 0.5 }}
                            className="absolute bottom-[3%] left-[10%] z-20 h-[220px] w-[88%] overflow-hidden rounded-[25px] border-[3px] border-white bg-white shadow-md sm:-bottom-[5%] sm:h-[285px] sm:rounded-[32px]"
                        >
                            <img
                                src="/1.webp"
                                alt="Golden Tree Premium dates selection"
                                className="h-full w-full object-cover"
                            />

                            {/* Image Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#193D30]/65 via-transparent to-transparent" />

                            {/* Image Text */}
                            <div className="absolute bottom-5 left-5 z-10 text-white sm:bottom-7 sm:left-7">
                                <span className="text-[8px] font-bold uppercase tracking-[2.5px] sm:text-[10px]">
                                    Golden Tree Premium
                                </span>

                                <h3 className="mt-2 font-serif text-xl sm:text-3xl">
                                    From Nature, With Care.
                                </h3>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* RIGHT CONTENT */}
                    <div className="relative">

                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="mb-2 flex items-center gap-3"
                        >
                            <span className="size-2 rounded-full bg-[#A4863B]" />

                            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#A4863B]">
                                BUILT FOR BUSINESS
                            </span>
                        </motion.div>

                        <motion.h2
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="max-w-[650px] font-serif text-[clamp(38px,5vw,66px)] leading-[1.05] tracking-[-1.5px] text-[#193D30]"
                        >
                            More than products.
                            <br />
                            A supply partner.
                        </motion.h2>

                        {/* Features Grid */}
                        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 sm:gap-x-7 sm:gap-y-10">

                            {features.map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <motion.div
                                        key={item.number}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.6,
                                            delay: index * 0.08,
                                        }}
                                        whileHover={{ y: -5 }}
                                        className="group border-t border-[#E9E7DF] pt-4"
                                    >

                                        <div className="mb-4 flex items-center justify-between">

                                            <span className="text-[10px] font-bold tracking-widest text-[#A4863B]">
                                                {item.number} / {item.category}
                                            </span>

                                            <div className="grid size-8 place-items-center rounded-full bg-[#F3F5EF] text-[#193D30] transition-all duration-300 group-hover:bg-[#193D30] group-hover:text-white">
                                                <Icon size={15} strokeWidth={1.6} />
                                            </div>

                                        </div>

                                        <h3 className="font-serif text-lg leading-tight text-[#193D30] sm:text-xl">
                                            {item.title}
                                        </h3>

                                        <p className="mt-2 text-[11px] leading-[1.8] text-[#85847B] sm:text-xs">
                                            {item.description}
                                        </p>

                                    </motion.div>
                                );
                            })}

                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
