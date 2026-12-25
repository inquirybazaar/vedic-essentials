
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Menu,
    X,
    ChevronDown,
    ArrowUpRight,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import ContactPopup from "./ContactPopup";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about-us" },
    {
        name: "Our Products",
        href: "/our-products",
        megaMenu: true,
    },
    // { name: "Private Label", href: "/private-label" },
    { name: "Our Articles", href: "/our-articles" },
    { name: "Contact Us", href: "/contact-us" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [contactOpen, setContactOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);

    // Fetch active categories from MongoDB
    useEffect(() => {
        const fetchMenuData = async () => {
            try {
                const [categoryRes, productRes] = await Promise.all([
                    fetch("/api/categories?status=active"),
                    fetch("/api/products"),
                ]);

                const categoryData = await categoryRes.json();
                const productData = await productRes.json();

                if (categoryData.success) {
                    setCategories(categoryData.categories);

                    if (categoryData.categories.length > 0) {
                        setSelectedCategory(categoryData.categories[0]);
                    }
                }

                if (productData.success) {
                    setProducts(productData.products);
                }
            } catch (error) {
                console.error("Mega menu fetch error:", error);
            }
        };

        fetchMenuData();
    }, []);

    // Navbar scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Close mobile menu when navigating
    useEffect(() => {
        setMobileOpen(false);
        setActiveDropdown(null);
    }, [pathname]);

    // Hide navbar on admin pages
    if (pathname.startsWith("/admin")) {
        return null;
    }

    return (
        <>
            <header className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${scrolled
                ? "border-b border-[#E9E0CD] bg-[#FAF9F5]/95 shadow-md backdrop-blur-xl"
                : "border-b border-white/15 bg-[#193D30]/10 backdrop-blur-sm"
                }`}
            >
                <nav className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

                    {/* MAIN NAVBAR */}
                    <div className="flex h-[70px] items-center justify-between lg:h-[82px]">
                        {/* LOGO */}
                        <Link
                            href="/"
                            onClick={() => setMobileOpen(false)}
                            className="shrink-0"
                        >
                            <Image
                                src="/logo-2.webp"
                                alt="Vedic Essentials"
                                width={250}
                                height={100}
                                priority
                                unoptimized
                                className={`h-auto w-[155px] object-contain transition-all duration-300 sm:w-[180px] lg:w-[200px] ${scrolled ? "" : "brightness-0 invert"
                                    }`}
                            />
                        </Link>

                        {/* DESKTOP NAVIGATION */}
                        <div className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/10 p-1 backdrop-blur-lg lg:flex">
                            {navLinks.map((link) => (
                                <div
                                    key={link.name}
                                    className="group relative"
                                >

                                    {/* NAV LINK */}
                                    <Link
                                        href={link.href}
                                        className={`relative z-20 flex items-center gap-1 rounded-full px-4 py-2.5 text-[14px] font-medium transition-all duration-300 ${scrolled
                                            ? "text-[#193D30] hover:bg-[#193D30] hover:text-[#FAF0DF]"
                                            : "text-white hover:bg-white hover:text-[#193D30]"
                                            }`}
                                    >
                                        {link.name}

                                        {link.megaMenu && (
                                            <ChevronDown
                                                size={13}
                                                className="transition-transform duration-300 group-hover:rotate-180"
                                            />
                                        )}
                                    </Link>

                                    {link.megaMenu && (
                                        <div className="invisible absolute left-1/2 top-6 z-50 w-[850px] -translate-x-1/2 translate-y-4 pt-5 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                                            <div className="overflow-hidden rounded-2xl border border-[#E9E0CD] bg-white shadow-[0_25px_70px_rgba(0,0,0,0.15)]">
                                                <div className="grid grid-cols-[250px_1fr] min-h-[390px]">
                                                    {/* LEFT CATEGORY SIDEBAR */}
                                                    <div className="border-r border-[#E9E0CD] bg-[#FAF9F5] p-5">
                                                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A4863B]">
                                                            Browse Categories
                                                        </p>

                                                        <div className="space-y-1">

                                                            {categories.map((category) => (
                                                                <button
                                                                    key={category._id}
                                                                    onMouseEnter={() => setSelectedCategory(category)}
                                                                    onClick={() => setSelectedCategory(category)}
                                                                    className={`flex w-full items-center gap-3 rounded-lg p-2.5 text-left transition-all duration-200 ${selectedCategory?._id === category._id
                                                                        ? "bg-[#193D30] text-white shadow-md"
                                                                        : "text-[#193D30] hover:bg-[#EDE9DE]"
                                                                        }`}
                                                                >

                                                                    {/* SMALL CATEGORY IMAGE */}
                                                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white">

                                                                        {category.image?.url ? (
                                                                            <img
                                                                                src={category.image.url}
                                                                                alt={category.name}
                                                                                className="h-full w-full object-contain p-1"
                                                                            />
                                                                        ) : (
                                                                            <span className="text-xs text-[#A4863B]">
                                                                                GT
                                                                            </span>
                                                                        )}

                                                                    </div>

                                                                    <span className="flex-1 text-sm font-medium">
                                                                        {category.name}
                                                                    </span>

                                                                    <ChevronDown
                                                                        size={15}
                                                                        className="-rotate-90 opacity-70"
                                                                    />

                                                                </button>
                                                            ))}

                                                        </div>
                                                    </div>

                                                    {/* RIGHT PRODUCT LINKS */}
                                                    <div className="p-4">
                                                        <div className="mb-2 flex items-center justify-between border-b border-[#E9E0CD] pb-1">
                                                            <div>
                                                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A4863B]">
                                                                    Explore Collection
                                                                </p>

                                                                <h3 className="mt-1 font-serif text-2xl text-[#193D30]">
                                                                    {selectedCategory?.name || "Our Products"}
                                                                </h3>
                                                            </div>

                                                            <Link
                                                                href="/our-products"
                                                                className="flex items-center gap-1 text-xs font-semibold text-[#A4863B] transition hover:text-[#193D30]"
                                                            >
                                                                View All Products
                                                                <ArrowUpRight size={15} />
                                                            </Link>
                                                        </div>

                                                        {/* PRODUCTS */}
                                                        <div className="grid grid-cols-2 gap-3">
                                                            {products.filter((product) => {
                                                                const categoryId = product.category?._id || product.category;

                                                                return (
                                                                    selectedCategory &&
                                                                    String(categoryId) === String(selectedCategory._id) &&
                                                                    product.status === "active"
                                                                );
                                                            }).map((product) => (
                                                                <Link
                                                                    key={product._id} href={`/${product.slug}`}
                                                                    className="group/product flex items-center gap-3 rounded-xl border border-[#E9E0CD] px-2 py-1 transition-all duration-300 hover:border-[#A4863B] hover:bg-[#FAF9F5] hover:shadow-sm"
                                                                >

                                                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#FAF9F5]">

                                                                        {product.images?.[0]?.url ? (
                                                                            <img
                                                                                src={product.images[0].url}
                                                                                alt={product.images[0].alt || product.name}
                                                                                className="h-full w-full object-contain transition-transform duration-300 group-hover/product:scale-110"
                                                                            />
                                                                        ) : (
                                                                            <span className="text-[10px] text-[#A4863B]">
                                                                                Golden Tree
                                                                            </span>
                                                                        )}

                                                                    </div>

                                                                    <div className="min-w-0 flex-1">

                                                                        <h4 className="line-clamp-2 text-sm font-semibold text-[#193D30] transition group-hover/product:text-[#A4863B]">
                                                                            {product.name}
                                                                        </h4>

                                                                        <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-medium text-[#A4863B]">
                                                                            View Product
                                                                            <ArrowUpRight size={11} />
                                                                        </span>

                                                                    </div>

                                                                </Link>
                                                            ))}
                                                        </div>


                                                        {/* EMPTY STATE */}
                                                        {selectedCategory &&
                                                            products.filter((product) => {
                                                                const categoryId = product.category?._id || product.category;

                                                                return (
                                                                    String(categoryId) === String(selectedCategory._id) &&
                                                                    product.status === "active"
                                                                );
                                                            }).length === 0 && (
                                                                <div className="flex min-h-[180px] items-center justify-center text-center">
                                                                    <div>
                                                                        <p className="font-serif text-lg text-[#193D30]">
                                                                            No Products Available
                                                                        </p>
                                                                        <p className="mt-1 text-xs text-gray-500">
                                                                            Products will appear here soon.
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* DESKTOP CTA */}
                        <button onClick={() => setContactOpen(true)}
                            className={`hidden items-center gap-2 rounded-full px-5 py-3 text-[12px] font-semibold uppercase tracking-wider transition-all duration-300 lg:flex ${scrolled
                                ? "bg-[#193D30] text-[#FAF0DF] hover:bg-[#A4863B]"
                                : "bg-[#D9BC72] text-[#193D30] hover:bg-[#FAF0DF]"
                                }`}
                        >
                            Request Bulk Quote
                            <ArrowUpRight size={15} />
                        </button>

                        {/* MOBILE TOGGLE */}
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className={`flex h-10 w-10 items-center justify-center rounded-full transition lg:hidden ${scrolled ? "text-[#193D30]" : "text-white"
                                }`}
                            aria-label={mobileOpen ? "Close menu" : "Open menu"}
                        >
                            {mobileOpen ? <X size={25} /> : <Menu size={25} />}
                        </button>
                    </div>

                    {/* MOBILE MENU */}
                    <div
                        className={`overflow-hidden transition-all duration-500 lg:hidden ${mobileOpen
                            ? "max-h-[80vh] opacity-100"
                            : "max-h-0 opacity-0"
                            }`}
                    >
                        <div className="mb-4 max-h-[75vh] overflow-y-auto border border-[#E9E0CD] bg-[#FAF9F5] p-4 shadow-xl">

                            {navLinks.map((link) => (
                                <div
                                    key={link.name}
                                    className="border-b border-[#E9E0CD]"
                                >

                                    <div className="flex items-center justify-between">

                                        <Link
                                            href={link.href}
                                            onClick={() => {
                                                if (!link.megaMenu) {
                                                    setMobileOpen(false);
                                                }
                                            }}
                                            className="py-3 text-sm font-medium text-[#193D30]"
                                        >
                                            {link.name}
                                        </Link>

                                        {link.megaMenu && (
                                            <button
                                                onClick={() =>
                                                    setActiveDropdown(
                                                        activeDropdown === link.name
                                                            ? null
                                                            : link.name
                                                    )
                                                }
                                                className="p-2 text-[#A4863B]"
                                                aria-label={`Toggle ${link.name}`}
                                            >
                                                <ChevronDown
                                                    size={17}
                                                    className={`transition-transform ${activeDropdown === link.name
                                                        ? "rotate-180"
                                                        : ""
                                                        }`}
                                                />
                                            </button>
                                        )}

                                    </div>

                                    {/* MOBILE BACKEND CATEGORIES */}
                                    {link.megaMenu &&
                                        activeDropdown === link.name && (
                                            <div className="mb-3 ml-2 border-l border-[#D9BC72] pl-3">

                                                <Link
                                                    href="/our-products"
                                                    onClick={() => setMobileOpen(false)}
                                                    className="block py-2 text-xs font-semibold text-[#193D30]"
                                                >
                                                    View All Products
                                                </Link>

                                                {categories.map((item) => (
                                                    <Link
                                                        key={item._id}
                                                        href={`/our-products?category=${encodeURIComponent(item.slug)}`}
                                                        onClick={() => setMobileOpen(false)}
                                                        className="flex items-center gap-3 py-2.5 text-xs text-[#77776B] transition hover:text-[#A4863B]"
                                                    >
                                                        {item.image?.url && (
                                                            <img
                                                                src={item.image.url}
                                                                alt={item.name}
                                                                className="h-10 w-10 rounded-md bg-[#F5F1E8] object-contain p-1"
                                                            />
                                                        )}

                                                        {item.name}

                                                        <ArrowUpRight
                                                            size={13}
                                                            className="ml-auto"
                                                        />
                                                    </Link>
                                                ))}

                                            </div>
                                        )}

                                </div>
                            ))}

                            <Link
                                href="/bulk-enquiry"
                                onClick={() => setMobileOpen(false)}
                                className="mt-4 flex items-center justify-center gap-2 bg-[#193D30] px-5 py-3.5 text-xs font-semibold text-[#FAF0DF]"
                            >
                                Request Bulk Quote
                                <ArrowUpRight size={16} />
                            </Link>

                        </div>
                    </div>
                </nav>

            </header>

            <ContactPopup
                open={contactOpen}
                onClose={() => setContactOpen(false)}
                productName={"Bulk Dates Order"}
            />
        </>
    );
}
