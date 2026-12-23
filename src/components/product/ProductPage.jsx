"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { Award, Leaf, Minus, Package, Phone, Plus, Send, MessageCircle, Sprout } from "lucide-react";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"] });
const PHONE = "918750501570";
const money = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const href = (p) => `/products/${p.categorySlug}/${p.slug}`; // match your route
const wrap = "relative mx-auto max-w-6xl px-5 md:px-8";
const title = `${serif.className} font-bold leading-12`;
const small = "text-xs leading-relaxed text-[#77776B]";
const pill = "inline-flex items-center justify-center gap-4 rounded-full bg-[#D9BC72] px-5 py-2.5 text-sm font-semibold text-[#102D23] transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#102D23]";

function Decor({ src, className }) {
    return <Image src={`/${src}.webp`} alt="" aria-hidden width={400} height={400}
        className={`pointer-events-none absolute z-10 h-auto object-contain ${className}`} />;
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

    const contact = `/contact?${new URLSearchParams({ product: product.name, pack: pack.weight, quantity: qty })}`;
    const message = `Hello, I want to enquire about ${product.name}.\nPack: ${pack.weight}\nQuantity: ${qty}\nTotal: ${money(total)}`;

    const photo = (cls, sizes = "50vw", priority = false) => (
        <div className={`relative ${cls}`}>
            <Image src={product.image} alt={product.name} fill sizes={sizes} priority={priority} className="object-contain drop-shadow-xl" />
        </div>
    );

    return (
        <main className="overflow-hidden bg-[#FFFFFF] text-[#102D23]">
            {/* Hero: text left, large bowl right */}
            <section className="relative bg-[#193D30] pb-5 pt-5 text-[#FAF0DF]">
                <Decor src="leaf-top-left" className="-left-4 top-2 w-16 md:w-40" />
                <Decor src="leaf-top-left" className="right-0 top-0 w-24 md:w-44" />
                <Decor src="leaf-top-left" className="-bottom-12 left-0 w-16 md:w-28" />
                <div className={`${wrap} grid items-center gap-6 md:grid-cols-[2fr_3fr]`}>
                    <div>
                        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap gap-2 text-[11px] text-[#F5EBD6]/80">
                            <Link href="/">Home</Link><span>/</span>
                            <Link href={`/products/${product.categorySlug}`}>{product.category}</Link><span>/</span>
                            <span aria-current="page">{product.name}</span>
                        </nav>
                        <p className="text-xs font-semibold tracking-widest text-[#D9BC72]">AJWA DATES</p>
                        <h1 className={`${title} mt-2 text-5xl md:text-6xl`}>{product.name}</h1>
                        <p className="mt-5 max-w-sm text-sm text-[#F5EBD6]">{product.description}</p>
                        <p className="mt-1 flex flex-wrap items-baseline gap-3">
                            <span className={`${title} text-4xl text-[#D9BC72]`}>{money(pack.price)}</span>
                            {off > 0 && <><del className="text-sm text-[#F5EBD6]/70">{money(pack.oldPrice)}</del><span className="text-xs">{off}% off</span></>}
                        </p>
                        <Link href={contact} className={`${pill} mt-10`}><Send size={18} />Inquiry Now</Link>
                    </div>
                    {photo("aspect-[6/5]", "(min-width:768px) 60vw, 100vw", true)}
                </div>
            </section>

            {/* Order band with torn edges: pack box left, note right */}
            <section className="relative bg-[#FAF0DF] py-8">
                <Torn color="#FAF0DF" />
                <div className={`${wrap} grid gap-8 md:grid-cols-2`}>
                    <div>
                        <h2 className={`${title} text-2xl`}>Choose Your Pack</h2>
                        <div className="mt-3 rounded-xl bg-[#FFFFFF] p-4">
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
                            <h2 className={`${title} text-2xl`}>Order Directly</h2>
                            <p className={`${small} mt-1`}>Message or call us with your chosen pack and quantity.</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                <a href={`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={pill}><MessageCircle size={14} />WhatsApp</a>
                                <a href={`tel:+${PHONE}`} className={pill}><Phone size={14} />Call Now</a>
                            </div>
                        </div>
                    </div>
                </div>
                <Torn color="#FFFFFF" bottom />
            </section>

            {/* Three rounded product cards */}
            {related.length > 0 && (
                <ul aria-label="Related products" className={`${wrap} grid gap-4 py-8 sm:grid-cols-3`}>
                    {related.map((p) => (
                        <li key={p.id}>
                            <Link href={href(p)} className="group block h-full rounded-xl bg-[#F5EBD6] p-4">
                                <div className="relative aspect-[5/4]">
                                    <Image src={p.image} alt={p.name} fill sizes="(min-width:640px) 33vw, 100vw" className="object-contain transition duration-500 group-hover:scale-105" />
                                </div>
                                <p className="mt-2 text-[10px] text-[#77776B]">{p.category}</p>
                                <h3 className={`${title} text-2xl`}>{p.name}</h3>
                                <div className="mt-2 flex items-center justify-between border-t border-[#D9BC72] pt-2">
                                    <span className={`${title} text-xl`}>{money(p.packs[0].price)}</span>
                                    <span className={pill}>View</span>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}

            {/* Feature row */}
            <section className={`${wrap} grid gap-6 py-8 md:grid-cols-2 md:gap-0`}>
                <div className="flex items-center gap-5 md:pr-8">
                    {photo("h-32 w-40 shrink-0", "112px")}
                    <div>
                        <h2 className={`${title} text-3xl`}>Natural Goodness</h2>
                        <p className={small}>Wholesome dates with rich taste and soft texture.</p>
                    </div>
                </div>
                <div className="flex items-center gap-5 md:border-l md:border-dotted md:border-[#D9BC72] md:pl-8">
                    <Sprout size={80} strokeWidth={1} className="shrink-0 text-[#D9BC72]" />
                    <div>
                        <h2 className={`${title} text-2xl`}>Quality In Every Detail</h2>
                        <p className={small}>Care goes into selecting and packing every order.</p>
                    </div>
                </div>
            </section>

            {/* Torn cream band: narrow list card + wide promo */}
            <section className="relative mt-6 bg-[#FAF0DF]">
                <Torn color="#FAF0DF" />
                <div className={`${wrap} grid gap-4 md:grid-cols-[1fr_2.1fr] py-8`}>
                    <div className="relative rounded-xl bg-[#F5EBD6] p-5">
                        <Decor src="leaf-top-left" className="right-2 top-2 w-14" />
                        <h2 className={`${title} text-2xl`}>Naturally Premium</h2>
                        <ul className="mt-4 divide-y divide-[#D9BC72] text-sm">
                            {[[Leaf, "Naturally sweet"], [Award, "Carefully selected"], [Package, "Neatly packed"]].map(([I, t]) => (
                                <li key={t} className="flex items-center gap-3 py-3">
                                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[#193D30] text-[#D9BC72]"><I size={15} /></span>{t}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="grid items-center rounded-xl bg-[#193D30] p-6 text-[#FAF0DF] sm:grid-cols-2">
                        <div>
                            <h2 className={`${title} text-4xl`}>A Taste Of Natural Goodness</h2>
                            <p className="my-3 text-xs text-[#F5EBD6]">Enjoy {product.name} at home or as a gift.</p>
                            <Link href={contact} className={pill}>Enquire Now</Link>
                        </div>
                        {photo("aspect-square", "(min-width:640px) 33vw, 100vw")}
                    </div>
                </div>

                {/* Collection title, big image left, two columns right */}
                <div className="relative py-8 bg-white">
                    <h2 className={`${title} text-center text-4xl`}>The Premium Collection</h2>
                    <Decor src="leaf-top-left" className="-bottom-8 left-0 w-24 md:w-44" />
                    <Decor src="leaf-top-left" className="-bottom-8 right-0 w-20 md:w-36" />
                    <div className={`${wrap} mt-4 grid items-center gap-4 md:grid-cols-2`}>
                        {photo("aspect-video")}
                        <div className="grid grid-cols-3 divide-x divide-[#D9BC72]">
                            {[["Natural Goodness", "Enjoyed just as nature made them."], ["Premium Quality", "Chosen for size and texture."], ["Careful Packaging", "Packed to stay fresh."]].map(([h, t]) => (
                                <div key={h} className="px-3">
                                    <h3 className={`${title} text-lg`}>{h}</h3>
                                    <p className={small}>{t}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}