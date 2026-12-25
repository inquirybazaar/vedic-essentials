
"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Search,
    SlidersHorizontal,
    ArrowUpRight,
    X,
} from "lucide-react";

const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(Number(price) || 0);

const serif = "font-serif";

export default function AllProducts({
    initialCategory = "All Products",
    allProducts = [],
    categories = [],
}) {
    const [activeCategory, setActiveCategory] = useState(initialCategory);
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("featured");

    // Filter and sort products
    const filteredProducts = useMemo(() => {
        let products = allProducts.filter((product) => {
            const categoryName =
                product.category?.name || product.category || "";

            const matchesCategory =
                activeCategory === "All Products" ||
                categoryName === activeCategory;

            const searchText = search.toLowerCase();

            const matchesSearch =
                product.name?.toLowerCase().includes(searchText) ||
                categoryName.toLowerCase().includes(searchText);

            return matchesCategory && matchesSearch;
        });

        if (sortBy === "low-high") {
            products = [...products].sort(
                (a, b) => Number(a.price || 0) - Number(b.price || 0)
            );
        } else if (sortBy === "high-low") {
            products = [...products].sort(
                (a, b) => Number(b.price || 0) - Number(a.price || 0)
            );
        } else if (sortBy === "name") {
            products = [...products].sort((a, b) =>
                a.name.localeCompare(b.name)
            );
        }

        return products;
    }, [allProducts, activeCategory, search, sortBy]);

    // Count products for each category
    const getCategoryCount = (categoryName) =>
        allProducts.filter((product) => {
            const name = product.category?.name || product.category || "";
            return name === categoryName;
        }).length;

    return (
        <main className="min-h-screen bg-[#FAF9F5]">
            {/* Hero */}
            <section className="relative flex min-h-[350px] items-center justify-center overflow-hidden bg-[#193D30] sm:min-h-[450px]">

                <Image
                    src="/1.webp"
                    alt="Golden Tree Premium dates and date palm plantation"
                    fill
                    unoptimized
                    priority
                    sizes="100vw"
                    className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-[#102D23]/35 via-[#193D30]/45 to-[#102D23]/60" />

                <div className="relative z-10 mx-auto max-w-4xl px-5 pt-20 text-center">

                    <span className="inline-flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#D9BC72] sm:text-[10px]">
                        <span className="h-px w-7 bg-[#D9BC72]" />
                        Discover Our Collection
                        <span className="h-px w-7 bg-[#D9BC72]" />
                    </span>

                    <h1 className={`${serif} mt-5 text-5xl font-semibold text-[#FAF0DF] sm:text-6xl lg:text-7xl`}>
                        {activeCategory === "All Products"
                            ? "All Products"
                            : activeCategory}
                    </h1>

                    <p className="mx-auto mt-5 max-w-3xl text-xs leading-7 text-white/80 sm:text-base">
                        Explore our carefully selected collection of premium
                        dates, bringing natural goodness and exceptional taste
                        to every occasion.
                    </p>

                </div>
            </section>

            {/* Products Area */}
            <section className="mx-auto max-w-[1500px] px-4 py-8 sm:px-7 lg:px-12 lg:py-10">

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-[245px_1fr] lg:gap-12">

                    {/* Category Sidebar */}
                    <aside className="h-fit lg:sticky lg:top-24">

                        <div className="rounded-sm border border-[#E8E2D5] bg-white p-6">

                            <div className="mb-6 flex items-center justify-between">
                                <h2 className="font-serif text-xl font-semibold text-[#193D30]">
                                    Categories
                                </h2>

                                <SlidersHorizontal
                                    size={18}
                                    className="text-[#A4863B]"
                                />
                            </div>

                            <div className="space-y-1">

                                <Link
                                    href="/our-products"
                                    className={`flex w-full items-center justify-between border-b border-[#F0EDE6] py-3 text-left text-sm transition ${activeCategory === "All Products"
                                        ? "font-semibold text-[#193D30]"
                                        : "text-gray-500 hover:text-[#193D30]"
                                        }`}
                                >
                                    <span>All Products</span>

                                    <span className="text-xs text-[#A4863B]">
                                        {allProducts.length}
                                    </span>
                                </Link>

                                {categories.map((category) => (
                                    <Link
                                        key={category._id || category.slug}
                                        href={`/${category.slug}`}
                                        className={`flex w-full items-center justify-between border-b border-[#F0EDE6] py-3 text-left text-sm transition ${activeCategory === category.name
                                            ? "font-semibold text-[#193D30]"
                                            : "text-gray-500 hover:text-[#193D30]"
                                            }`}
                                    >
                                        <span>{category.name}</span>

                                        <span className="text-xs text-[#A4863B]">
                                            {getCategoryCount(category.name)}
                                        </span>
                                    </Link>
                                ))}

                            </div>

                            <div className="mt-8 border-t border-[#E8E2D5] pt-6">
                                <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[#A4863B]">
                                    Our Collection
                                </p>

                                <p className="font-serif text-lg leading-snug text-[#193D30]">
                                    Naturally Sweet. Exceptionally Premium.
                                </p>
                            </div>

                        </div>
                    </aside>

                    {/* Product Listing */}
                    <div className="min-w-0">

                        {/* Search and Sort */}
                        <div className="mb-5 flex flex-col gap-4 border-b border-[#E8E2D5] pb-4 sm:flex-row sm:items-center sm:justify-between">

                            <div>
                                <h2 className="font-serif text-2xl font-semibold text-[#193D30]">
                                    {activeCategory}
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    Showing {filteredProducts.length} products
                                </p>
                            </div>

                            <div className="flex flex-col gap-3 sm:flex-row">

                                {/* Search */}
                                <div className="flex h-11 items-center gap-2 border border-[#E5E0D6] bg-white px-3 sm:w-64">

                                    <Search
                                        size={17}
                                        className="shrink-0 text-[#A4863B]"
                                    />

                                    <input
                                        type="text"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Search products..."
                                        className="w-full bg-transparent text-sm text-[#193D30] outline-none placeholder:text-gray-400"
                                    />

                                    {search && (
                                        <button
                                            type="button"
                                            onClick={() => setSearch("")}
                                            aria-label="Clear search"
                                        >
                                            <X size={15} className="text-gray-400" />
                                        </button>
                                    )}

                                </div>

                                {/* Sort */}
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="h-11 border border-[#E5E0D6] bg-white px-3 text-sm text-[#193D30] outline-none"
                                >
                                    <option value="featured">Sort: Featured</option>
                                    <option value="low-high">Price: Low to High</option>
                                    <option value="high-low">Price: High to Low</option>
                                    <option value="name">Name: A to Z</option>
                                </select>

                            </div>
                        </div>

                        {/* Product Grid */}
                        {filteredProducts.length > 0 ? (

                            <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-3">

                                {filteredProducts.map((product) => (

                                    <article
                                        key={product._id || product.slug}
                                        className="group min-w-0 bg-white"
                                    >

                                        {/* Product Image */}
                                        <Link
                                            href={`/${product.slug}`}
                                            className="relative block overflow-hidden bg-[#F1EDE4]"
                                        >

                                            <div className="relative flex aspect-[4/3] items-center justify-center p-5 sm:p-8">

                                                {product.image ? (
                                                    <Image
                                                        src={product.image}
                                                        alt={product.name}
                                                        fill
                                                        unoptimized
                                                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                                        className="object-contain p-4 transition-transform duration-700 group-hover:scale-105 sm:p-6"
                                                    />
                                                ) : (
                                                    <span className="text-xs text-[#A4863B]">
                                                        Golden Tree Premium
                                                    </span>
                                                )}

                                            </div>

                                            {product.badge && (
                                                <span className="absolute left-3 top-3 bg-[#193D30] px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.15em] text-white sm:text-[10px]">
                                                    {product.badge}
                                                </span>
                                            )}

                                            <span className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white text-[#193D30] opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                                <ArrowUpRight size={17} />
                                            </span>

                                        </Link>

                                        {/* Product Details */}
                                        <div className="px-2 py-4">

                                            <p className="mb-1 text-[10px] uppercase tracking-[0.16em] text-[#A4863B] sm:text-xs">
                                                {product.category?.name || product.category}
                                            </p>

                                            <Link href={`/${product.slug}`}>
                                                <h3 className="font-serif text-base font-semibold text-[#193D30] transition-colors hover:text-[#A4863B] sm:text-lg">
                                                    {product.name}
                                                </h3>
                                            </Link>

                                            <p className="mt-1 text-xs text-gray-500">
                                                {product.weight}
                                            </p>

                                            <div className="mt-3 flex flex-wrap items-center gap-2">

                                                <span className="text-base font-semibold text-[#193D30] sm:text-lg">
                                                    {formatPrice(product.price)}
                                                </span>

                                                {Number(product.oldPrice) > Number(product.price) && (
                                                    <span className="text-xs text-gray-400 line-through">
                                                        {formatPrice(product.oldPrice)}
                                                    </span>
                                                )}

                                            </div>

                                            <Link
                                                href={`/${product.slug}`}
                                                className="mt-4 inline-flex items-center gap-2 border-b border-[#A4863B] pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#193D30] transition-all hover:gap-3 sm:text-xs"
                                            >
                                                View Product
                                                <ArrowUpRight size={14} />
                                            </Link>

                                        </div>

                                    </article>

                                ))}

                            </div>

                        ) : (

                            <div className="flex min-h-[300px] flex-col items-center justify-center text-center">

                                <Search
                                    size={30}
                                    className="mb-4 text-[#A4863B]"
                                />

                                <h3 className="font-serif text-xl font-semibold text-[#193D30]">
                                    No Products Found
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    Try another search or select a different category.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearch("");
                                        setActiveCategory("All Products");
                                    }}
                                    className="mt-5 border-b border-[#A4863B] pb-1 text-sm font-medium text-[#193D30]"
                                >
                                    Clear Filters
                                </button>

                            </div>

                        )}

                    </div>
                </div>
            </section>
        </main>
    );
}
