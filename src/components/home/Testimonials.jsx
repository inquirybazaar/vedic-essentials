
"use client";

import { motion } from "framer-motion";
import {
    Star,
    Quote,
    ArrowUpRight,
    MessageCircle,
} from "lucide-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const reviews = [
    {
        name: "Rahul Sharma",
        role: "Retail Partner",
        location: "New Delhi",
        review:
            "The quality of dates is excellent. Our customers appreciate the freshness, taste and premium packaging.",
        initials: "RS",
    },
    {
        name: "Amit Verma",
        role: "Wholesale Buyer",
        location: "Mumbai",
        review:
            "A dependable supplier with a great product range. The overall experience and product consistency have been impressive.",
        initials: "AV",
    },
    {
        name: "Priya Mehta",
        role: "Regular Customer",
        location: "Gurugram",
        review:
            "Loved the taste and quality of the dates. The packaging is attractive and the products feel premium.",
        initials: "PM",
    },
    {
        name: "Vikram Singh",
        role: "Business Partner",
        location: "Jaipur",
        review:
            "Good variety, premium presentation and a product range that works well for our business requirements.",
        initials: "VS",
    },
    {
        name: "Neha Kapoor",
        role: "Retail Customer",
        location: "Delhi",
        review:
            "The dates are delicious and have a wonderful texture. A great choice for everyday consumption and gifting.",
        initials: "NK",
    },
    {
        name: "Rohit Agarwal",
        role: "Distributor",
        location: "Lucknow",
        review:
            "We appreciate the product variety and professional approach. Looking forward to continuing our association.",
        initials: "RA",
    },
];

export default function Testimonials() {
    return (
        <section className="bg-[#fff] px-3 py-5 sm:px-6 sm:py-6 lg:px-10 lg:py-8">

            <div className="mx-auto max-w-[1450px] overflow-hidden rounded-[25px] bg-[#FAFAF7] px-5 py-6 sm:rounded-[35px] sm:px-10 sm:py-8 lg:px-16 lg:py-10">

                {/* TOP VISUAL SECTION */}
                <div className="relative mx-auto mb-8 max-w-[1250px]">

                    {/* Decorative Background */}
                    <div className="absolute left-1/2 top-1/2 size-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E8EEDC] blur-3xl sm:size-[350px]" />

                    <div className="relative grid items-center gap-10 md:grid-cols-[1fr_0.85fr_1fr]">

                        {/* Left Review Highlight */}
                        <motion.div
                            initial={{ opacity: 0, x: -25 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="order-2 md:order-1"
                        >
                            <div className="border-l-2 border-[#A4863B] pl-5">
                                <div className="mb-3 flex gap-1 text-[#B08D42]">
                                    {[1, 2, 3, 4, 5].map((n) => (
                                        <Star key={n} size={13} fill="currentColor" />
                                    ))}
                                </div>

                                <h3 className="font-serif text-xl text-[#193D30] sm:text-2xl">
                                    Quality worth sharing.
                                </h3>

                                <p className="mt-3 text-xs leading-6 text-[#77776F]">
                                    Great experiences begin with great products.
                                    Discover what our customers appreciate.
                                </p>

                                <span className="mt-4 block text-[9px] font-bold uppercase tracking-[2px] text-[#A4863B]">
                                    CUSTOMER EXPERIENCES
                                </span>
                            </div>
                        </motion.div>

                        {/* Centre Logo Visual */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.85 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative order-1 mx-auto flex aspect-square w-full max-w-[240px] items-center justify-center md:order-2"
                        >
                            {/* Outer Orbit */}
                            <div className="absolute inset-0 rounded-full border border-dashed border-[#BBA66D]/50" />

                            {/* Inner Orbit */}
                            <div className="absolute inset-5 rounded-full border border-[#BBA66D]/40" />

                            {/* Logo Circle */}
                            <div className="relative z-10 flex size-[145px] items-center justify-center rounded-full border border-[#E9E2CC] bg-white p-3 overflow-hidden shadow-xl sm:size-[165px]">

                                <img
                                    src="/logo.webp"
                                    alt="Golden Tree Premium Logo"
                                    className="h-full w-full object-cover"
                                    draggable="false"
                                />

                            </div>

                            {/* Orbit Dots */}
                            <div className="absolute left-0 top-[25%] size-3 rounded-full bg-[#A4863B]" />

                            <div className="absolute right-2 top-[15%] size-4 rounded-full bg-[#193D30]" />

                            <div className="absolute bottom-[12%] right-[8%] size-3 rounded-full bg-[#A4863B]" />
                        </motion.div>

                        {/* Right Review Highlight */}
                        <motion.div
                            initial={{ opacity: 0, x: 25 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="order-3"
                        >
                            <div className="border-l-2 border-[#A4863B] pl-5">
                                <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#A4863B]">
                                    BUILT ON TRUST
                                </span>

                                <h3 className="mt-3 font-serif text-xl text-[#193D30] sm:text-2xl">
                                    Every connection matters.
                                </h3>

                                <p className="mt-3 text-xs leading-6 text-[#77776F]">
                                    From product selection to lasting
                                    partnerships, we value every relationship.
                                </p>
                            </div>
                        </motion.div>

                    </div>
                </div>

                {/* HEADING */}
                <div className="flex flex-col justify-between gap-5 border-b border-[#E7E5DC] pb-2 sm:flex-row sm:items-end">

                    <div>
                        <div className="mb-3 flex items-center gap-3">
                            <span className="h-px w-8 bg-[#A4863B]" />
                            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#A4863B]">
                                CUSTOMER STORIES
                            </span>
                        </div>

                        <h2 className="font-serif text-3xl text-[#193D30] sm:text-4xl lg:text-5xl">
                            Words that mean more.
                        </h2>
                    </div>

                    <p className="max-w-[340px] text-xs leading-6 text-[#77776F]">
                        A closer look at the experiences and relationships
                        behind Golden Tree Premium.
                    </p>
                </div>

                {/* TESTIMONIAL CARDS */}
                <div className="relative">

                    <Swiper
                        modules={[Autoplay, Navigation]}
                        spaceBetween={16}
                        slidesPerView={1}
                        slidesPerGroup={1}
                        loop={true}
                        speed={800}
                        grabCursor={true}
                        watchSlidesProgress={true}
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        navigation={{
                            prevEl: ".review-prev",
                            nextEl: ".review-next",
                        }}
                        breakpoints={{
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 16,
                            },
                            1024: {
                                slidesPerView: 3,
                                spaceBetween: 20,
                            },
                        }}
                        className="testimonial-swiper !pt-8 !pb-5"
                    >

                        {reviews.map((review, index) => (
                            <SwiperSlide key={`${review.name}-${index}`} className="h-auto">

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5 }}
                                    whileHover={{ y: -6 }}
                                    className="group relative flex h-full min-h-[235px] flex-col justify-between border border-[#E9E6DC] bg-white p-6 transition-all duration-300 hover:border-[#B49A5B] hover:shadow-lg sm:p-7"
                                >

                                    <div>
                                        <div className="flex items-center justify-between">

                                            <div className="flex gap-1 text-[#B08D42]">
                                                {[1, 2, 3, 4, 5].map((n) => (
                                                    <Star
                                                        key={n}
                                                        size={13}
                                                        fill="currentColor"
                                                    />
                                                ))}
                                            </div>

                                            <Quote
                                                size={25}
                                                className="text-[#E9E4D5] transition-colors group-hover:text-[#A4863B]"
                                            />

                                        </div>

                                        <p className="mt-5 text-sm leading-7 text-[#5F625C]">
                                            "{review.review}"
                                        </p>
                                    </div>

                                    <div className="mt-7 flex items-center gap-3 border-t border-[#EFEEE8] pt-5">

                                        <div className="grid size-10 shrink-0 place-items-center rounded-full bg-[#E9EEDF] font-serif text-sm text-[#193D30]">
                                            {review.initials}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h3 className="text-xs font-bold text-[#193D30]">
                                                {review.name}
                                            </h3>

                                            <p className="mt-1 text-[10px] text-[#929188]">
                                                {review.role} · {review.location}
                                            </p>
                                        </div>

                                        <ArrowUpRight
                                            size={17}
                                            className="text-[#A4863B] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                                        />

                                    </div>

                                </motion.div>

                            </SwiperSlide>
                        ))}

                    </Swiper>

                    {/* Navigation */}
                    <div className="flex items-center justify-end gap-3">

                        <button
                            className="review-prev grid size-11 place-items-center rounded-full border border-[#DCDACF] text-[#193D30] transition-all hover:bg-[#193D30] hover:text-white"
                            aria-label="Previous reviews"
                        >
                            <ChevronLeft size={19} />
                        </button>

                        <button
                            className="review-next grid size-11 place-items-center rounded-full bg-[#193D30] text-white transition-all hover:bg-[#A4863B]"
                            aria-label="Next reviews"
                        >
                            <ChevronRight size={19} />
                        </button>

                    </div>

                </div>

            </div>
        </section>
    );
}
