"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { Award, Leaf, Minus, Package, Phone, Plus, Send, MessageCircle, Sprout, ArrowUpRight, ShieldCheck, Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import {
    Dumbbell,
    Heart,
    Smile,
} from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"] });
const PHONE = "918750501570";
const money = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const href = (p) => `/${p.slug}`; // match your route
const wrap = "relative mx-auto max-w-6xl px-5 md:px-8";
const title = `${serif.className} font-bold leading-12`;
const small = "text-xs leading-relaxed text-[#77776B]";
const pill = "inline-flex items-center justify-center gap-4 rounded-full bg-[#D9BC72] px-5 py-2.5 text-sm font-semibold text-[#102D23] transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#102D23]";

function ProductImageSlider({ images = [], productName }) {
    const slides = images.length
        ? images
        : [{ url: "", alt: productName }];

    return (
        <div className="product-image-slider relative aspect-square w-full overflow-hidden">
            <Swiper
                modules={[Autoplay, Pagination]}
                slidesPerView={1}
                loop={slides.length > 1}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
                pagination={{
                    clickable: true,
                }}
                className="h-full w-full"
            >
                {slides.map((image, index) => (
                    <SwiperSlide key={image.url || index}>
                        <div className="relative flex h-full w-full items-center justify-center">
                            {image.url ? (
                                <Image
                                    src={image.url}
                                    alt={image.alt || productName}
                                    fill
                                    priority={index === 0}
                                    sizes="(min-width:768px) 60vw, 90vw"
                                    className="object-contain drop-shadow-xl"
                                />
                            ) : (
                                <span className="text-sm text-white/60">
                                    Product image
                                </span>
                            )}
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}

const benefits = [
    {
        number: "01",
        title: "Fitness",
        subtitle: "ENERGY FOR AN ACTIVE LIFE",
        description:
            "Power your active lifestyle with naturally occurring sugars that provide energy for workouts and everyday movement.",
        icon: Dumbbell,
    },
    {
        number: "02",
        title: "Maternity",
        subtitle: "NOURISHING MOMENTS",
        description:
            "Enjoy naturally nourishing dates as part of a varied and balanced diet throughout your motherhood journey.",
        icon: Heart,
    },
    {
        number: "03",
        title: "Kids",
        subtitle: "NATURALLY SWEET GOODNESS",
        description:
            "A naturally sweet snack option for growing children, bringing delicious goodness to everyday snack time.",
        icon: Smile,
    },
    {
        number: "04",
        title: "Elder Care",
        subtitle: "GOODNESS AT EVERY AGE",
        description:
            "Soft and naturally sweet dates make a convenient addition to daily meals and mindful snacking.",
        icon: Sprout,
    },
];

function ProductBenefits() {
    return (
        <section className="relative overflow-hidden bg-white py-10 md:py-12">

            {/* Left Date Image */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 1 }}
                className="pointer-events-none absolute -left-20 top-0 z-0 hidden w-[280px] lg:block xl:w-[350px]"
            >
                <Image
                    src="/aboutimg.webp"
                    alt="Fresh dates hanging from a date palm"
                    width={600}
                    height={700}
                    className="h-auto w-full object-contain"
                />
            </motion.div>

            {/* Right Date Image */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 1 }}
                className="pointer-events-none absolute -right-20 top-0 z-0 hidden w-[280px] lg:block xl:w-[350px]"
            >
                <Image
                    src="/gg.webp"
                    alt="Date palm leaves with clusters of dates"
                    width={600}
                    height={700}
                    className="h-auto w-full object-contain"
                />
            </motion.div>

            <div className={`${wrap} relative z-10`}>
                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto mb-8 max-w-2xl text-center"
                >
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#A4863B]">
                        Beyond Everyday Goodness
                    </span>

                    <h2 className={`${serif.className} font-bold mt-1 text-4xl text-[#193D30] sm:text-5xl`}>
                        Goodness For Every
                        <span className="block text-[#A4863B]">
                            Stage Of Life
                        </span>
                    </h2>
                </motion.div>

                {/* Benefits Cards */}
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                    {benefits.map((benefit, index) => {
                        const Icon = benefit.icon;

                        return (
                            <motion.div
                                key={benefit.number}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.12,
                                }}
                                className="group relative flex flex-col overflow-hidden border border-[#D9BC72]/40 bg-[#FAF9F5] p-3 transition-all duration-500 hover:-translate-y-1 hover:border-[#A4863B] hover:shadow-xl"
                            >
                                <div className="flex items-start justify-between">
                                    <span className="text-xs tracking-widest text-[#A4863B]">
                                        {benefit.number}
                                    </span>

                                    <div className="grid h-10 w-10 place-items-center rounded-full border border-[#D9BC72]/60 bg-[#193D30] text-[#D9BC72] transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                                        <Icon size={19} strokeWidth={1.5} />
                                    </div>
                                </div>

                                <div className="mt-4 flex-1">
                                    <span className="text-[8px] uppercase tracking-[0.15em] text-[#A4863B]">
                                        {benefit.subtitle}
                                    </span>

                                    <h3 className={`${serif} font-semibold text-2xl text-[#193D30]`}>
                                        {benefit.title}
                                    </h3>

                                    <p className="mt-1 text-[11px] leading-5 text-[#77776B]">
                                        {benefit.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

function Decor({ src, className }) {
    return (
        <motion.img
            src={`/${src}.webp`}
            alt=""
            aria-hidden="true"
            width={400}
            height={400}
            initial={{ opacity: 0, y: -15 }}
            animate={{
                opacity: 1,
                y: [0, -10, 0],
                rotate: [0, 2, 0],
            }}
            transition={{
                opacity: { duration: 0.8 },
                y: {
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                },
                rotate: {
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                },
            }}
            className={`pointer-events-none absolute z-10 h-auto object-contain ${className}`}
        />
    );
}

/* Torn paper edge, as in the reference. Sits on the top or bottom of a section. */
const points = Array.from({ length: 81 }, (_, i) => `${i * 15},${6 + [0, 9, 3, 12, 5, 10, 1][(i * 3) % 7]}`).join(" ");
function Torn({ color, bottom }) {
    return (
        <svg aria-hidden viewBox="0 0 1200 24" preserveAspectRatio="none"
            className={`absolute inset-x-0 h-4 w-full md:h-6 ${bottom ? "bottom-0" : "top-0 -translate-y-[95%] rotate-0"}`}>
            <polygon points={`0,24 ${points} 1200,24`} fill={color} />
        </svg>
    );
}

export default function ProductPage({ product, products = [] }) {
    if (!product?.packs?.length) return <p className="p-10 text-center">Product not available.</p>;
    return <Detail key={product.id} product={product} products={products} />;
}

const features = [
    {
        icon: Leaf,
        title: "Natural Goodness",
        description:
            "Enjoy the naturally rich taste, soft texture and wholesome goodness of carefully selected dates.",
    },
    {
        icon: Award,
        title: "Premium Quality",
        description:
            "Each selection is made with attention to quality, appearance and the distinctive character of every variety.",
    },
    {
        icon: Package,
        title: "Careful Packaging",
        description:
            "Thoughtfully packed to help maintain freshness and deliver a premium experience.",
    },
];

function Detail({ product, products }) {
    const [packId, setPackId] = useState(product.packs[0].id);
    const [qty, setQty] = useState(1);
    const pack = product.packs.find((p) => p.id === packId) ?? product.packs[0];
    const total = pack.price * qty;
    const off = pack.oldPrice > pack.price ? Math.round((1 - pack.price / pack.oldPrice) * 100) : 0;

    const others = products.filter((p) => p.id !== product.id);
    const related = [
        ...others.filter((p) => p.categorySlug === product.categorySlug),
        ...others.filter((p) => p.categorySlug !== product.categorySlug),
    ].slice(0, 3);

    const contact = `/contact-us?${new URLSearchParams({ product: product.name, pack: pack.weight, quantity: qty })}`;
    const message = `Hello, I want to enquire about ${product.name}.\nPack: ${pack.weight}\nQuantity: ${qty}\nTotal: ${money(total)}`;

    const photo = (cls, sizes = "50vw", priority = false) => (
        <div className={`relative flex justify-center items-center ${cls}`}>
            <img src={product.image} alt={product.name} fill sizes={sizes} priority={priority} className="object-contain drop-shadow-xl" />
        </div>
    );

    return (
        <main className="overflow-hidden bg-[#FFFFFF] text-[#102D23]">
            {/* Hero: text left, large bowl right */}
            <section className="relative bg-[#193D30] pb-5 pt-5 text-[#FAF0DF]">
                <Decor src="date-palm-decor" className="-left-4 top-20 w-16 md:w-80" />
                <Decor src="date-palm-decor" className="right-0 top-20 w-24 md:w-80 scale-x-[-1]" />
                <Decor src="leaf-top-left" className="-bottom-12 left-0 w-16 md:w-28" />
                <div className={`${wrap} grid items-center gap-6 md:grid-cols-[2fr_3fr]`}>
                    <div>
                        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap gap-2 text-[11px] text-[#F5EBD6]/80">
                            <Link href="/">Home</Link><span>/</span>
                            <Link href={`/${product.categorySlug}`}>
                                {product.category}
                            </Link>
                            <span>/</span>
                            <span aria-current="page">{product.name}</span>
                        </nav>
                        <p className="text-xs font-semibold tracking-widest text-[#D9BC72]">
                            {product.category}
                        </p>
                        <h1 className={`${title} mt-2 text-5xl md:text-6xl`}>{product.name}</h1>
                        <p className="mt-5 max-w-sm text-sm text-[#F5EBD6]">
                            {product.shortDescription}
                        </p>
                        <p className="mt-1 flex flex-wrap items-baseline gap-3">
                            <span className={`${title} text-4xl text-[#D9BC72]`}>{money(pack.price)}</span>
                            {off > 0 && <><del className="text-sm text-[#F5EBD6]/70">{money(pack.oldPrice)}</del><span className="text-xs">{off}% off</span></>}
                        </p>
                        <Link href={contact} className={`${pill} mt-5`}><Send size={18} />Inquiry Now</Link>
                    </div>
                    <ProductImageSlider
                        images={product.images}
                        productName={product.name}
                    />
                </div>
            </section>

            {/* Order band with torn edges: pack box left, note right */}
            <section className="relative bg-[#FAF0DF] pt-5 pb-15">
                <Torn color="#FAF0DF" />
                <div className={`${wrap} grid gap-8 md:grid-cols-2`}>
                    <div>
                        <h2 className={`${title} text-2xl`}>Choose Your Pack</h2>
                        <div className="rounded-xl bg-[#FFFFFF] p-4">
                            <div className="grid grid-cols-2 gap-3" role="group" aria-label="Pack size">
                                {product.packs.map((p) => (
                                    <button key={p.id} type="button" aria-pressed={p.id === pack.id} onClick={() => { setPackId(p.id); setQty(1); }}
                                        className={`rounded-lg border border-[#D9BC72] p-2 ${p.id === pack.id ? "bg-[#D9BC72]" : "bg-[#F5EBD6]"}`}>
                                        <span className={`${title} block text-xl`}>{p.weight}</span>
                                        <span className="text-xs">{money(p.price)}</span>
                                    </button>
                                ))}
                            </div>
                            <div className="mt-3 flex items-center justify-between">
                                <div className="flex items-center rounded-full border border-[#D9BC72]">
                                    <button type="button" aria-label="Decrease quantity" disabled={qty === 1} onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-2 disabled:opacity-40"><Minus size={14} /></button>
                                    <span className="w-8 text-center text-sm" aria-live="polite">{qty}</span>
                                    <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)} className="p-2"><Plus size={14} /></button>
                                </div>
                                <p className="text-sm">Total <strong className="ml-1 text-lg">{money(total)}</strong></p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-5">
                        {photo("h-32 w-32 shrink-0", "112px")}
                        <div>
                            <h2 className={`${serif.className} font-bold text-3xl`}>Order Directly</h2>
                            <p className={`${small} mt-1`}>Message or call us with your chosen pack and quantity.</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                <a href={`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={pill}><MessageCircle size={18} />WhatsApp</a>
                                <a href={`tel:+${PHONE}`} className={pill}><Phone size={18} />Call Now</a>
                            </div>
                        </div>
                    </div>
                </div>
                <Torn color="#FFFFFF" bottom />
            </section>

            {/* Feature row */}
            <section className={`${wrap} grid gap-6 py-8 md:grid-cols-2 md:gap-0`}>
                <div className="flex items-center gap-5 md:pr-8">
                    {photo("h-32 w-40 shrink-0", "112px")}
                    <div>
                        <span className="text-[9px] uppercase tracking-[0.2em] text-[#A4863B]">
                            Golden Tree Selection
                        </span>

                        <h2 className={`${serif.className} font-bold text-3xl`}>
                            Natural Goodness
                        </h2>

                        <p className={`${small} mt-2`}>
                            Carefully selected dates with a naturally
                            rich taste and satisfying texture.
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-5 md:border-l md:border-dotted md:border-[#D9BC72] md:pl-8">
                    <Sprout size={80} strokeWidth={1} className="shrink-0 text-[#D9BC72]" />
                    <div>
                        <span className="text-[9px] uppercase tracking-[0.2em] text-[#A4863B]">
                            Our Promise
                        </span>

                        <h2 className={`${serif.className} font-bold text-3xl`}>
                            Quality In Every Detail
                        </h2>

                        <p className={`${small} mt-2`}>
                            Care goes into selecting, presenting and
                            packing every order for a premium experience.
                        </p>
                    </div>
                </div>
            </section>

            {/* Torn cream band: narrow list card + wide promo */}
            <section className="relative bg-[#FAF0DF]">
                <Torn color="#FAF0DF" />
                <section className="relative overflow-hidden bg-[#FAF0DF] py-12">
                    <Torn color="#FAF0DF" />

                    <div className={`${wrap} grid gap-4 py-4 md:grid-cols-[1fr_2.1fr]`}>
                        {/* Left panel - Product Features */}
                        <div className="relative overflow-hidden bg-[#E9E8D5] p-6 sm:p-8">
                            <Decor
                                src="leaf-top-left"
                                className="right-0 top-0 w-16"
                            />

                            <span className="text-[9px] uppercase tracking-[0.2em] text-[#A4863B]">
                                Product Details
                            </span>

                            <h2 className={`${title} mt-3 text-3xl`}>
                                Specifications
                            </h2>

                            <div className="mt-5 divide-y divide-[#D9BC72]/60">
                                {product.specifications?.length > 0 ? (
                                    product.specifications.map((spec, index) => (
                                        <div
                                            key={`${spec.name}-${index}`}
                                            className="flex items-start justify-between gap-4 py-3 text-xs"
                                        >
                                            <span className="font-medium text-[#193D30]">
                                                {spec.name}
                                            </span>

                                            <span className="max-w-[55%] text-right text-[#77776B]">
                                                {spec.value}
                                            </span>
                                        </div>
                                    ))
                                ) : (
                                    <p className={`${small} py-3`}>
                                        Product specifications will be updated soon.
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Right panel - Product Description */}
                        <div className="grid items-center gap-2 overflow-hidden bg-[#193D30] p-6 text-[#FAF0DF] sm:grid-cols-2 sm:p-8">

                            <div>
                                <span className="text-[9px] uppercase tracking-[0.2em] text-[#D9BC72]">
                                    Golden Tree Premium
                                </span>

                                <h2 className={`${serif.className} font-bold text-3xl sm:text-4xl`}>
                                    A Taste Of Natural Goodness
                                </h2>

                                <div
                                    className="my-4 max-h-56 overflow-y-auto text-xs leading-6 text-[#F5EBD6]/80
                    [&_p]:mb-3 [&_ul]:ml-4 [&_ul]:list-disc
                    [&_ol]:ml-4 [&_ol]:list-decimal
                    [&_strong]:font-semibold [&_strong]:text-[#D9BC72]"
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            product.description ||
                                            product.shortDescription ||
                                            `Discover the distinctive taste of ${product.name}, thoughtfully selected for your enjoyment.`
                                    }}
                                />

                                <Link href={contact} className={pill}>
                                    Enquire Now
                                    <ArrowUpRight size={14} />
                                </Link>
                            </div>

                            {photo(
                                "aspect-square",
                                "(min-width:640px) 33vw, 100vw"
                            )}
                        </div>
                    </div>
                </section>

                {/* Collection title, big image left, two columns right */}
                <section className="relative overflow-hidden bg-white py-12">
                    <Decor
                        src="dateside2"
                        className="-bottom-8 left-2 w-24 md:w-40"
                    />

                    <Decor
                        src="dateside"
                        className="right-0 -top-8 w-20 rotate-180 md:w-56"
                    />

                    <div className={wrap}>
                        <div className="text-center">
                            <span className="text-[9px] uppercase tracking-[0.25em] text-[#A4863B]">
                                Discover Our Quality
                            </span>

                            <h2 className={`${title} text-4xl`}>
                                The Premium Collection
                            </h2>
                        </div>

                        <div className="grid items-center gap-8 md:grid-cols-2">
                            {/* Product Image */}
                            <div className="">
                                {photo("aspect-[5/4]", "40vw")}
                            </div>

                            {/* Dynamic Features with Icons */}
                            <div className="divide-y divide-[#D9BC72]/50">
                                {product.features?.length > 0 ? (
                                    product.features.map((feature, index) => {
                                        const icons = [
                                            Leaf,
                                            Award,
                                            Package,
                                            Sprout,
                                            ShieldCheck,
                                            Star,
                                        ];

                                        const Icon = icons[index % icons.length];

                                        return (
                                            <div
                                                key={`${feature}-${index}`}
                                                className="flex gap-4 py-5"
                                            >
                                                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#193D30] text-[#D9BC72]">
                                                    <Icon size={17} />
                                                </span>

                                                <div>
                                                    <h3 className={`${serif.className} font-bold text-xl`}>
                                                        {feature}
                                                    </h3>

                                                    <p className={`${small} mt-1`}>
                                                        Carefully selected to deliver quality
                                                        and natural goodness.
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <p className={`${small} py-5`}>
                                        Product features will be updated soon.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            </section>

            {/* Related Products */}
            {related.length > 0 && (
                <section className="bg-[#FAF0DF] py-8">
                    <div className={wrap}>
                        <div className="mb-5">
                            <span className="text-[9px] uppercase tracking-[0.25em] text-[#A4863B]">
                                You May Also Like
                            </span>

                            <h2 className={`${serif.className} font-bold text-3xl`}>
                                Related Products
                            </h2>
                        </div>

                        <ul
                            aria-label="Related products"
                            className="grid gap-4 sm:grid-cols-2 md:grid-cols-3"
                        >
                            {related.map((p) => {
                                const firstPack = p.packs?.[0];

                                return (
                                    <li key={p.id}>
                                        <Link
                                            href={href(p)}
                                            className="group block h-full rounded-xl bg-[#fff] p-3 transition-shadow duration-300 hover:shadow-lg"
                                        >
                                            {/* Product Image */}
                                            <div className="relative aspect-square overflow-hidden rounded-lg">
                                                {p.image ? (
                                                    <Image
                                                        src={p.image}
                                                        alt={p.name}
                                                        fill
                                                        sizes="(min-width:768px) 30vw, (min-width:640px) 45vw, 90vw"
                                                        className="object-contain transition duration-500 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <div className="grid h-full place-items-center text-xs text-[#77776B]">
                                                        No Image Available
                                                    </div>
                                                )}
                                            </div>

                                            <p className="text-[10px] text-[#77776B]">
                                                {p.category}
                                            </p>

                                            <h3 className={`${serif.className} font-bold tracking-tight text-2xl`}>
                                                {p.name}
                                            </h3>

                                            <div className="mt-1 flex items-center justify-between gap-2 border-t border-[#D9BC72] pt-1">
                                                <div>
                                                    {firstPack ? (
                                                        <div className="flex items-center justify-center">
                                                            <span className={`font-bold text-xl`}>
                                                                {money(firstPack.price)}
                                                            </span>

                                                            {firstPack.oldPrice > firstPack.price && (
                                                                <span className="ml-2 mt-1 text-xs text-[#77776B] line-through">
                                                                    {money(firstPack.oldPrice)}
                                                                </span>
                                                            )}
                                                        </div>
                                                    ) : (
                                                        <span className="text-xs text-[#77776B]">
                                                            Enquire for price
                                                        </span>
                                                    )}
                                                </div>

                                                <span className={pill}>
                                                    View
                                                    <ArrowUpRight size={14} />
                                                </span>
                                            </div>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </section>
            )}

            <ProductBenefits />
        </main>
    );
}