"use client"
import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    Leaf,
    Award,
    PackageCheck,
    Sprout,
    CheckCircle2,
    Globe2,
    Heart,
    ShieldCheck,
    Check,
    Target,
    Eye,
    Users,
    Route,
} from "lucide-react";
import {
    Store,
    Hotel,
    ChefHat,
    Factory,
    Gift,
    Tags,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
const serif = "font-serif";

const benefits = [
    {
        icon: Leaf,
        title: "Natural Goodness",
        description:
            "We celebrate the naturally rich taste and goodness of carefully selected dates.",
    },
    {
        icon: Award,
        title: "Premium Selection",
        description:
            "Our focus is on selecting quality date varieties with distinctive taste and texture.",
    },
    {
        icon: PackageCheck,
        title: "Careful Packaging",
        description:
            "Every product is thoughtfully packed to help preserve its quality and freshness.",
    },
];

const values = [
    {
        number: "01",
        title: "Quality First",
        description:
            "We believe a premium experience begins with careful selection and attention to detail.",
    },
    {
        number: "02",
        title: "Natural Goodness",
        description:
            "We bring the naturally delightful taste of dates to everyday moments and special occasions.",
    },
    {
        number: "03",
        title: "Trust & Care",
        description:
            "From product selection to packaging, we focus on creating a dependable experience.",
    },
];

function LeafImage({ src, className = "" }) {
    return (
        <Image
            src={src}
            alt=""
            aria-hidden="true"
            width={450}
            height={450}
            className={`pointer-events-none absolute z-20 h-auto object-contain ${className}`}
        />
    );
}

export default function AboutPage() {
    return (
        <main className="overflow-hidden bg-[#FAF9F5] text-[#193D30]">
            <section className="relative flex min-h-[350px] items-center justify-center overflow-hidden bg-[#193D30] sm:min-h-[400px]">

                {/* Background image */}
                <Image
                    src="/3.webp"
                    alt="Golden Tree Premium dates and date palm plantation"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                />

                {/* Dark green overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#102D23]/35 via-[#193D30]/45 to-[#102D23]/60" />

                <div className="relative z-10 mx-auto max-w-4xl px-5 py-20 text-center">

                    <span className="inline-flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#D9BC72] sm:text-[10px]">
                        <span className="h-px w-7 bg-[#D9BC72]" />
                        The Story Behind Our Goodness
                        <span className="h-px w-7 bg-[#D9BC72]" />
                    </span>

                    <h1 className={`${serif} mt-5 text-5xl font-semibold text-[#FAF0DF] sm:text-6xl lg:text-7xl`}>
                        About Us
                    </h1>

                    <p className="mx-auto mt-5 max-w-3xl text-xs leading-7 text-white/80 sm:text-base">
                        Bringing the natural goodness of premium dates closer
                        to you through thoughtful selection, quality and care.
                        Discover the story and values behind Golden Tree Premium.
                    </p>
                </div>
            </section>

            {/* ABOUT GOLDEN TREE - EDITORIAL LAYOUT */}
            <section className="relative overflow-hidden bg-[#FAF9F5] px-5 py-12 sm:px-8 lg:px-14 lg:py-15">
                <div className="mx-auto grid max-w-[1400px] items-center gap-10 lg:grid-cols-[1fr_1.15fr_1fr] lg:gap-8">
                    {/* LEFT CONTENT */}
                    <div className="relative z-10">
                        <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#A4863B]">
                            About Vedic Essentials
                        </span>

                        <h2 className={`${serif} mt-1 text-4xl font-bold leading-[1.05] text-[#193D30] sm:text-[40px]`}>
                            A Paradise of
                            <br />
                            Natural Goodness.
                        </h2>

                        <p className="mt-4 max-w-sm text-xs leading-5 text-[#77776B]">
                            Golden Tree Premium brings you a thoughtfully selected
                            collection of premium dates, celebrating natural taste,
                            quality and the goodness of every variety.
                        </p>

                        {/* STATISTICS */}
                        <div className="mt-8 grid max-w-sm grid-cols-2 gap-x-5 gap-y-6">
                            <div className="border-b border-[#D9BC72]/60 pb-3">
                                <h3 className={`${serif} text-3xl font-bold text-[#193D30]`}>
                                    Premium
                                </h3>
                                <p className="mt-1 text-[9px] uppercase tracking-wider text-[#A4863B]">
                                    Date Selection
                                </p>
                            </div>

                            <div className="border-b border-[#D9BC72]/60 pb-3">
                                <h3 className={`${serif} text-3xl font-bold text-[#193D30]`}>
                                    Natural
                                </h3>
                                <p className="mt-1 text-[9px] uppercase tracking-wider text-[#A4863B]">
                                    Taste & Goodness
                                </p>
                            </div>

                            <div>
                                <h3 className={`${serif} text-3xl font-bold text-[#193D30]`}>
                                    Multiple
                                </h3>
                                <p className="mt-1 text-[9px] uppercase tracking-wider text-[#A4863B]">
                                    Date Varieties
                                </p>
                            </div>

                            <div>
                                <h3 className={`${serif} text-3xl font-bold text-[#193D30]`}>
                                    Every
                                </h3>
                                <p className="mt-1 text-[9px] uppercase tracking-wider text-[#A4863B]">
                                    Detail Matters
                                </p>
                            </div>
                        </div>

                        <Link
                            href="/all-products"
                            className="mt-7 inline-flex items-center gap-2 bg-[#193D30] px-5 py-3 text-[9px] font-semibold uppercase tracking-widest text-[#FAF0DF] transition hover:bg-[#A4863B]"
                        >
                            Explore Products
                            <ArrowUpRight size={14} />
                        </Link>
                    </div>

                    {/* CENTRE IMAGE COLLAGE */}
                    <div className="relative mx-auto min-h-[470px] w-full max-w-[480px] sm:min-h-[540px] lg:min-h-[570px]">
                        {/* Back image - fills the collage */}
                        <div className="absolute left-[12%] top-[25%] rounded-2xl z-0 w-[76%] overflow-hidden bg-[#E9E8D5]">
                            <div className="relative aspect-[4/4]">
                                <Image
                                    src="/5.webp"
                                    alt="Premium dates selection"
                                    fill
                                    sizes="(max-width: 1024px) 75vw, 380px"
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        {/* Top image */}
                        <div className="absolute -left-[10%] rounded-2xl top-0 z-10 w-[70%] overflow-hidden bg-[#F1E6CB] shadow-sm">
                            <div className="relative aspect-video">
                                <Image
                                    src="/4.webp"
                                    alt="Carefully selected premium dates"
                                    fill
                                    sizes="(max-width: 1024px) 75vw, 380px"
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        {/* Green overlapping brand card */}
                        <div className="absolute right-[-1%] top-[43%] z-30 rounded-2xl flex w-[42%] flex-col justify-center bg-[#193D30] p-2 text-[#FAF0DF] shadow-xl sm:right-[-5%] sm:p-4">

                            <Leaf
                                size={27}
                                strokeWidth={1.2}
                                className="mb-2 text-[#D9BC72]"
                            />

                            <h3 className={`${serif} text-lg font-bold leading-tight sm:text-xl`}>
                                Nature's
                                <br />
                                Finest Selection
                            </h3>
                        </div>

                        {/* Bottom image */}
                        <div className="absolute -bottom-10 rounded-2xl -left-[8%] z-20 w-[70%] overflow-hidden bg-[#F1E6CB] shadow-md">
                            <div className="relative aspect-video">
                                <Image
                                    src="/3.webp"
                                    alt="Premium date palm plantation"
                                    fill
                                    sizes="(max-width: 1024px) 75vw, 380px"
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="relative z-10">
                        <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#A4863B]">
                            Our Philosophy
                        </span>

                        <h2 className={`${serif} mt-1 text-4xl font-bold leading-[1.05] text-[#193D30] sm:text-[40px]`}>
                            Crafted by Nature.
                            <br />
                            Perfected by Us.
                        </h2>

                        <p className="mt-4 text-xs leading-5 text-[#77776B]">
                            We believe premium dates deserve thoughtful selection,
                            careful presentation and an experience that reflects
                            their natural goodness.
                        </p>

                        {/* Bullet points */}
                        <div className="mt-6 space-y-4">

                            {[
                                "Carefully selected date varieties",
                                "Focus on natural taste and quality",
                                "Thoughtful product presentation",
                                "Premium packaging and attention to detail",
                                "PURE DATES. NATURAL ENERGY"
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-3"
                                >
                                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#193D30] text-[#D9BC72]">
                                        <Check size={11} />
                                    </span>

                                    <p className="text-xs leading-5 text-[#193D30]">
                                        {item}
                                    </p>
                                </div>
                            ))}

                        </div>

                        <Link
                            href="/all-products"
                            className="mt-7 inline-flex items-center gap-2 bg-[#193D30] px-5 py-3 text-[9px] font-semibold uppercase tracking-widest text-[#FAF0DF] transition hover:bg-[#A4863B]"
                        >
                            Explore Products
                            <ArrowUpRight size={14} />
                        </Link>

                    </div>
                </div>
            </section>

            <section className="relative bg-white pb-8">
                {/* Background image area */}
                <div className="relative h-[260px] overflow-hidden sm:h-[300px] lg:h-[340px]">

                    <Image
                        src="/image.webp"
                        alt="Golden Tree Premium date palm plantation"
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                    />

                    <div className="absolute inset-0 bg-[#102D23]/65" />

                    {/* Heading */}
                    <div className="relative z-10 px-5 pt-9 text-center sm:pt-20">

                        <span className="text-[8px] font-medium uppercase tracking-[0.3em] text-[#D9BC72]">
                            Golden Tree Premium
                        </span>

                        <h2 className={`${serif} mt-2 text-3xl font-bold leading-tight text-white sm:text-4xl`}>
                            The Best Choice For
                            <br />
                            Your Business
                        </h2>

                    </div>
                </div>

                {/* INDUSTRIES WE SERVE - SWIPER */}
                <div className="relative z-20 mx-auto -mt-[85px] max-w-[1150px] px-5 sm:-mt-[50px] sm:px-8 lg:px-10">

                    <Swiper
                        modules={[Autoplay, Pagination]}
                        slidesPerView={1}
                        spaceBetween={12}
                        loop={true}
                        speed={800}
                        grabCursor={true}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        pagination={{
                            clickable: true,
                            el: ".industry-pagination",
                        }}
                        breakpoints={{
                            480: {
                                slidesPerView: 1.3,
                                spaceBetween: 14,
                            },
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 16,
                            },
                            1024: {
                                slidesPerView: 3,
                                spaceBetween: 18,
                            },
                        }}
                        className="industry-swiper !pb-3"
                    >

                        {[
                            {
                                icon: Store,
                                title: "Retailers & Distributors",
                                description:
                                    "Premium date varieties for retail stores, supermarkets and wholesale distribution.",
                                label: "Retail & Wholesale",
                            },
                            {
                                icon: Hotel,
                                title: "Hotels & Hospitality",
                                description:
                                    "Quality dates for hotels, restaurants, resorts and hospitality businesses.",
                                label: "HORECA",
                            },
                            {
                                icon: ChefHat,
                                title: "Bakeries & Cloud Kitchens",
                                description:
                                    "Naturally delicious dates for bakeries, desserts, recipes and food preparation.",
                                label: "Food Service",
                            },
                            {
                                icon: Factory,
                                title: "Food Manufacturers",
                                description:
                                    "Premium date varieties for food processing, ingredients and product manufacturing.",
                                label: "Manufacturing",
                            },
                            {
                                icon: Gift,
                                title: "Corporate & Gifting",
                                description:
                                    "Premium dates for festive gifting, corporate hampers and special occasions.",
                                label: "Gifting",
                            },
                            {
                                icon: Tags,
                                title: "Brand Owners",
                                description:
                                    "Date supply solutions for businesses building and growing their own product brands.",
                                label: "Brand Partnerships",
                            },
                        ].map((item) => {
                            const Icon = item.icon;

                            return (
                                <SwiperSlide key={item.title} className="h-auto">

                                    <div className="group flex h-full min-h-[185px] flex-col border-b-[3px] border-[#193D30] bg-[#FAF0DF] p-4 shadow-[0_5px_18px_rgba(25,61,48,0.08)] transition duration-300 hover:-translate-y-1 hover:border-[#A4863B] sm:p-5">

                                        <div className="flex items-center gap-3">

                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#193D30] text-[#D9BC72] transition group-hover:bg-[#D9BC72] group-hover:text-[#193D30]">
                                                <Icon size={17} strokeWidth={1.5} />
                                            </span>

                                            <h3 className={`${serif} text-base font-bold leading-tight text-[#193D30] sm:text-lg`}>
                                                {item.title}
                                            </h3>

                                        </div>

                                        <p className="mt-3 text-[10px] leading-[1.7] text-[#77776B]">
                                            {item.description}
                                        </p>

                                        <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#D9BC72]/50 pt-3">
                                            <span className="text-[8px] font-semibold uppercase tracking-wider text-[#A4863B]">
                                                {item.label}
                                            </span>

                                            <Link
                                                href="/contact"
                                                aria-label={`Enquire about ${item.title}`}
                                                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#193D30] text-[#D9BC72] transition hover:bg-[#D9BC72] hover:text-[#193D30]"
                                            >
                                                <ArrowUpRight size={14} />
                                            </Link>
                                        </div>

                                    </div>

                                </SwiperSlide>
                            );
                        })}

                    </Swiper>

                    {/* Swiper pagination */}
                    <div className="industry-pagination mt-4 flex items-center justify-center gap-2" />

                </div>

            </section>

            <section className="relative overflow-hidden bg-white px-5 py-12 sm:px-8 lg:px-14 lg:py-15">
                <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
                    {/* LEFT IMAGE COLLAGE */}
                    <div className="relative mx-auto min-h-[340px] w-full max-w-[520px] sm:min-h-[420px]">
                        {/* Main bottom image */}
                        <div className="absolute bottom-[5%] left-[8%] z-0 w-[72%] overflow-hidden rounded-xl bg-[#F1E6CB]">
                            <div className="relative aspect-[5/3]">
                                <Image
                                    src="/1.webp"
                                    alt="Premium dates and natural quality"
                                    fill
                                    sizes="(max-width:768px) 70vw, 350px"
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        {/* Top image */}
                        <div className="absolute left-[5%] -top-10 z-20 w-[60%] overflow-hidden rounded-xl border-[4px] border-white bg-[#F1E6CB] shadow-lg">
                            <div className="relative aspect-[5/3]">
                                <Image
                                    src="/4.webp"
                                    alt="Different varieties of premium dates"
                                    fill
                                    sizes="(max-width:768px) 50vw, 250px"
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        {/* Middle overlapping image */}
                        <div className="absolute -right-8 top-[10%] z-10 w-[52%] overflow-hidden rounded-xl border-[4px] border-white bg-[#F1E6CB] shadow-md">
                            <div className="relative aspect-[5/4]">
                                <Image
                                    src="/3.webp"
                                    alt="Golden Tree Premium dates packaging"
                                    fill
                                    sizes="(max-width:768px) 50vw, 270px"
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        {/* Bottom information cards */}
                        <div className="absolute -bottom-8 left-[40%] z-30 grid w-[60%] grid-cols-2 overflow-hidden rounded-xl border border-[#E8DFC9] bg-[#FAF0DF] shadow-lg">

                            <div className="border-r border-[#D9BC72]/50 p-3 sm:p-4">
                                <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#193D30] text-[#D9BC72]">
                                    <Leaf size={14} />
                                </div>

                                <h3 className={`${serif} text-sm font-bold text-[#193D30]`}>
                                    Naturally
                                </h3>

                                <p className="text-[9px] leading-4 text-[#77776B]">
                                    Goodness in every date.
                                </p>
                            </div>

                            <div className="p-3 sm:p-4">
                                <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#193D30] text-[#D9BC72]">
                                    <Award size={14} />
                                </div>

                                <h3 className={`${serif} text-sm font-bold text-[#193D30]`}>
                                    Premium
                                </h3>

                                <p className="text-[9px] leading-4 text-[#77776B]">
                                    Quality in every detail.
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="relative">

                        <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#A4863B]">
                            Why Golden Tree
                        </span>

                        <h2 className={`${serif} mt-3 text-4xl font-bold leading-[1.08] text-[#193D30] sm:text-5xl`}>
                            A Better Way
                            <br />
                            To Enjoy Premium Dates.
                        </h2>

                        <p className="mt-5 max-w-lg text-xs leading-6 text-[#77776B] sm:text-sm">
                            We focus on the details that make a difference:
                            the varieties we offer, the quality we look for
                            and the care that goes into every product.
                        </p>

                        {/* THREE BENEFIT ROWS */}
                        <div className="mt-5 space-y-4">

                            {[
                                {
                                    icon: Leaf,
                                    title: "Natural Goodness",
                                    description:
                                        "Enjoy the naturally rich taste and goodness of carefully selected dates.",
                                },
                                {
                                    icon: ShieldCheck,
                                    title: "Premium Quality",
                                    description:
                                        "A premium collection selected with attention to quality and detail.",
                                },
                                {
                                    icon: PackageCheck,
                                    title: "Thoughtful Packaging",
                                    description:
                                        "Carefully packed to help maintain freshness and product quality.",
                                },
                            ].map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.title}
                                        className="flex items-center gap-4"
                                    >

                                        {/* Green icon box */}
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#193D30] text-[#D9BC72] transition duration-300 hover:bg-[#A4863B] hover:text-white">
                                            <Icon size={21} strokeWidth={1.5} />
                                        </div>

                                        {/* Text */}
                                        <div>
                                            <h3 className={`${serif} text-lg font-bold text-[#193D30]`}>
                                                {item.title}
                                            </h3>

                                            <p className="max-w-md text-[10px] leading-5 text-[#77776B] sm:text-xs">
                                                {item.description}
                                            </p>
                                        </div>

                                    </div>
                                );
                            })}

                        </div>
                    </div>
                </div>
            </section>


            {/* =====================================
    OUR MISSION, VISION, TEAM & JOURNEY
===================================== */}
            <section className="relative overflow-hidden bg-white border-t border-[#193D30] px-5 py-8 sm:px-8 lg:px-14 lg:py-10">

                <div className="mx-auto max-w-[1250px]">

                    {/* Section heading */}
                    <div className="mb-5 max-w-4xl">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A4863B]">
                            What Defines Us
                        </span>

                        <h2 className={`${serif} mt-2 text-4xl font-bold text-[#193D30] sm:text-5xl`}>
                            More Than Dates.
                            <br />
                            A Purpose Behind Every Detail.
                        </h2>
                    </div>

                    {/* BENTO GRID */}
                    <div className="grid auto-rows-auto gap-4 md:grid-cols-2 lg:grid-cols-3">

                        {/* OUR MISSION */}
                        <div className="group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-2xl bg-[#193D30] p-6 text-[#FAF0DF] sm:p-8 lg:col-span-2">

                            <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border border-[#D9BC72]/20 transition duration-700 group-hover:scale-110" />
                            <div className="absolute -right-4 -top-8 h-44 w-44 rounded-full border border-[#D9BC72]/20" />

                            <div className="relative z-10 flex items-center justify-between">
                                <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#D9BC72]">
                                    01 / Our Purpose
                                </span>

                                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9BC72]/50 text-[#D9BC72]">
                                    <Target size={21} strokeWidth={1.4} />
                                </div>
                            </div>

                            <div className="relative z-10 mt-12 max-w-xl">
                                <h3 className={`${serif} text-3xl font-bold sm:text-4xl`}>
                                    Our Mission
                                </h3>

                                <p className="mt-4 max-w-lg text-xs leading-7 text-white/75 sm:text-sm">
                                    Our mission is to bring the natural goodness of
                                    premium dates to more people through thoughtful
                                    selection, quality-focused presentation and
                                    dependable service. We aim to make every
                                    experience with Golden Tree Premium meaningful.
                                </p>
                            </div>

                            <Leaf
                                size={100}
                                strokeWidth={0.6}
                                className="absolute -bottom-8 right-5 rotate-[-25deg] text-[#D9BC72]/15"
                            />
                        </div>


                        {/* OUR VISION */}
                        <div className="group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E9E0CD] bg-[#FAF0DF] p-6 sm:p-8">

                            <div className="flex items-center justify-between">
                                <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#A4863B]">
                                    02 / Our Direction
                                </span>

                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#193D30] text-[#D9BC72]">
                                    <Eye size={21} strokeWidth={1.4} />
                                </div>
                            </div>

                            <div className="relative z-10 mt-10">
                                <h3 className={`${serif} text-3xl font-bold text-[#193D30]`}>
                                    Our Vision
                                </h3>

                                <p className="mt-4 text-xs leading-7 text-[#77776B]">
                                    To build Golden Tree Premium into a trusted
                                    name for premium dates, recognised for
                                    quality, natural goodness and a thoughtful
                                    approach to every customer.
                                </p>
                            </div>

                            <div className="absolute -bottom-12 -right-10 h-36 w-36 rounded-full border border-[#A4863B]/20 transition duration-700 group-hover:scale-110" />
                        </div>


                        {/* OUR TEAM */}
                        <div className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl bg-[#E9E8D5] p-6 sm:p-8">

                            <div className="flex items-center justify-between">
                                <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#A4863B]">
                                    03 / The People
                                </span>

                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#193D30] text-[#D9BC72]">
                                    <Users size={21} strokeWidth={1.4} />
                                </div>
                            </div>

                            <div className="mt-10">
                                <h3 className={`${serif} text-3xl font-bold text-[#193D30]`}>
                                    Our Team
                                </h3>

                                <p className="mt-4 max-w-md text-xs leading-7 text-[#77776B]">
                                    Behind every Golden Tree Premium product is
                                    a team committed to careful selection,
                                    quality and creating a positive experience
                                    for our customers and business partners.
                                </p>
                            </div>

                            <div className="mt-6 flex items-center gap-2">
                                <span className="h-1.5 w-8 rounded-full bg-[#193D30]" />
                                <span className="h-1.5 w-1.5 rounded-full bg-[#A4863B]" />
                                <span className="h-1.5 w-1.5 rounded-full bg-[#A4863B]" />
                            </div>
                        </div>


                        {/* OUR JOURNEY */}
                        <div className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl bg-[#193D30] p-6 text-[#FAF0DF] sm:p-8 lg:col-span-2">

                            <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full border border-[#D9BC72]/20 transition duration-700 group-hover:scale-110" />
                            <div className="absolute -bottom-12 right-12 h-52 w-52 rounded-full border border-[#D9BC72]/20" />

                            <div className="relative z-10 flex items-center justify-between">
                                <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#D9BC72]">
                                    04 / Our Story
                                </span>

                                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9BC72]/50 text-[#D9BC72]">
                                    <Route size={21} strokeWidth={1.4} />
                                </div>
                            </div>

                            <div className="relative z-10 mt-10 max-w-xl">
                                <h3 className={`${serif} text-3xl font-bold sm:text-4xl`}>
                                    Our Journey
                                </h3>

                                <p className="mt-4 text-xs leading-7 text-white/75 sm:text-sm">
                                    Golden Tree Premium is built around a simple
                                    idea: celebrating the goodness of premium dates.
                                    Our journey continues with a focus on discovering
                                    quality varieties, building lasting relationships
                                    and bringing a premium experience to more customers.
                                </p>

                                <Link
                                    href="/all-products"
                                    className="mt-6 inline-flex items-center gap-2 border-b border-[#D9BC72] pb-2 text-[9px] font-semibold uppercase tracking-widest text-[#D9BC72] transition hover:text-white"
                                >
                                    Explore Our Collection
                                    <ArrowUpRight size={14} />
                                </Link>
                            </div>

                            <Leaf
                                size={110}
                                strokeWidth={0.6}
                                className="absolute -bottom-8 right-8 rotate-[-30deg] text-[#D9BC72]/15"
                            />
                        </div>

                    </div>
                </div>
            </section>

        </main>
    );
}
