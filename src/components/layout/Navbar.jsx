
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

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about-us" },
    {
        name: "Our Products",
        href: "/our-products",
        dropdown: [
            { name: "All Products", href: "/our-products" },
            { name: "Ajwa Dates", href: "/ajwa-dates" },
            { name: "Medjoul Dates", href: "/medjoul-dates" },
            { name: "Kimia Dates", href: "/kimia-dates" },
            { name: "Sukkari Dates", href: "/sukkari-dates" },
        ],
    },
    // { name: "Private Label", href: "/private-label" },
    { name: "Our Articles", href: "/our-articles" },
    { name: "Contact Us", href: "/contact-us" },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [scrolled, setScrolled] = useState(false);
const pathname = usePathname();

 if (pathname.startsWith("/admin")) {
    return null; // Don't render the navbar on admin or dashboard pages
  }
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${scrolled
                ? "border-b border-[#E9E0CD] bg-[#FAF9F5]/95 shadow-md backdrop-blur-xl"
                : "border-b border-white/15 bg-[#193D30]/10 backdrop-blur-sm"
                }`}
        >
            <nav className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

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
                            unoptimized
                            height={100}
                            priority
                            className={`h-auto w-[155px] object-contain transition-all duration-300 sm:w-[180px] lg:w-[200px] ${scrolled ? "" : "brightness-0 invert"
                                }`}
                        />
                    </Link>

                    {/* DESKTOP NAVIGATION */}
                    <div className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/10 p-1 backdrop-blur-lg lg:flex">

                        {navLinks.map((link) => (
                            <div key={link.name} className="group relative">

                                <Link
                                    href={link.href}
                                    className={`flex items-center gap-1 rounded-full px-4 py-2.5 text-[14px] font-medium transition-all duration-300 ${scrolled
                                        ? "text-[#193D30] hover:bg-[#193D30] hover:text-[#FAF0DF]"
                                        : "text-white hover:bg-white hover:text-[#193D30]"
                                        }`}
                                >
                                    {link.name}

                                    {link.dropdown && (
                                        <ChevronDown
                                            size={13}
                                            className="transition-transform duration-300 group-hover:rotate-180"
                                        />
                                    )}
                                </Link>

                                {/* DROPDOWN */}
                                {link.dropdown && (
                                    <div className="invisible absolute left-0 top-7.5 w-56 translate-y-3 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

                                        <div className="border border-[#E9E0CD] bg-[#FAF9F5] shadow-xl">
                                            {link.dropdown.map((item) => (
                                                <Link
                                                    key={item.name}
                                                    href={item.href}
                                                    className="flex items-center justify-between px-4 py-3 text-xs text-[#193D30] transition hover:bg-[#F1EAD9] hover:text-[#A4863B]"
                                                >
                                                    {item.name}
                                                    <ArrowUpRight size={13} />
                                                </Link>
                                            ))}
                                        </div>

                                    </div>
                                )}

                            </div>
                        ))}

                    </div>

                    {/* DESKTOP CTA */}
                    <Link
                        href="/bulk-enquiry"
                        className={`hidden items-center gap-2 rounded-full px-5 py-3 text-[12px] font-semibold uppercase tracking-wider transition-all duration-300 lg:flex ${scrolled
                            ? "bg-[#193D30] text-[#FAF0DF] hover:bg-[#A4863B]"
                            : "bg-[#D9BC72] text-[#193D30] hover:bg-[#FAF0DF]"
                            }`}
                    >
                        Request Bulk Quote
                        <ArrowUpRight size={15} />
                    </Link>

                    {/* MOBILE TOGGLE */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className={`flex h-10 w-10 items-center justify-center rounded-full transition lg:hidden ${scrolled
                            ? "text-[#193D30]"
                            : "text-white"
                            }`}
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                    >
                        {mobileOpen ? <X size={25} /> : <Menu size={25} />}
                    </button>

                </div>

                {/* MOBILE MENU */}
                <div
                    className={`overflow-hidden transition-all duration-500 lg:hidden ${mobileOpen
                        ? "max-h-[650px] opacity-100"
                        : "max-h-0 opacity-0"
                        }`}
                >
                    <div className="mb-4 border border-[#E9E0CD] bg-[#FAF9F5] p-4 shadow-xl">

                        {navLinks.map((link) => (
                            <div key={link.name} className="border-b border-[#E9E0CD]">

                                <div className="flex items-center justify-between">
                                    <Link
                                        href={link.href}
                                        onClick={() => {
                                            if (!link.dropdown) {
                                                setMobileOpen(false);
                                            }
                                        }}
                                        className="py-3 text-sm font-medium text-[#193D30]"
                                    >
                                        {link.name}
                                    </Link>

                                    {link.dropdown && (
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

                                {link.dropdown && activeDropdown === link.name && (
                                    <div className="mb-3 ml-3 border-l border-[#D9BC72] pl-4">
                                        {link.dropdown.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                onClick={() => setMobileOpen(false)}
                                                className="block py-2 text-xs text-[#77776B] hover:text-[#A4863B]"
                                            >
                                                {item.name}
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
    );
}
