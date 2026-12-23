
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Menu,
    X,
    ChevronDown,
    ArrowUpRight,
    Headset,
    Mail,
} from "lucide-react";

const navLinks = [
    { name: "Home", href: "/" },
    {
        name: "About Us",
        href: "/about-us",
    },
    {
        name: "Our Products",
        href: "/our-products",
        dropdown: [
            { name: "Dates", href: "/dates" },
        ],
    },
    { name: "Private Label", href: "/private-label" },
    { name: "Certifications", href: "/certifications" },
    { name: "Contact Us", href: "/contact-us" },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);

    return (
        <header className="sticky top-0 z-50 w-full bg-white shadow-sm">

            {/* Top Bar */}
            <div className="hidden md:block bg-[#A98A32] text-white">
                <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center text-xs">

                    <p className="tracking-wide">
                        Premium Natural Wellness Products | B2B & Wholesale Solutions
                    </p>

                    <div className="flex items-center gap-6">
                        <a href="mailto:info@vedicessentials.com"
                            className="flex items-center gap-2 hover:text-[#F8EBC5]">
                            <Mail size={14} />
                            Business Enquiries
                        </a>

                        <span className="flex items-center gap-2">
                            <Headset size={14} />
                            Wholesale Support
                        </span>
                    </div>
                </div>
            </div>

            {/* Main Navbar */}
            <nav className="max-w-7xl mx-auto px-5 lg:px-6">
                <div className="h-20 lg:h-24 flex items-center justify-between">

                    {/* Logo */}
                    <Link href="/" className="shrink-0">
                        <Image
                            src="/vedic-logo-file.png"
                            alt="Vedic Essentials"
                            width={280}
                            height={100}
                            priority
                            className="w-[190px] sm:w-[220px] lg:w-[250px] h-auto object-contain"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-7 xl:gap-9">

                        {navLinks.map((link) => (
                            <div key={link.name} className="relative group">

                                <Link
                                    href={link.href}
                                    className="flex items-center gap-1 text-[14px] font-medium text-[#353535] hover:text-[#A98A32] transition-colors py-8"
                                >
                                    {link.name}

                                    {link.dropdown && (
                                        <ChevronDown
                                            size={15}
                                            className="transition-transform duration-300 group-hover:rotate-180"
                                        />
                                    )}
                                </Link>

                                {/* Dropdown */}
                                {link.dropdown && (
                                    <div className="absolute top-15 left-0 w-60 bg-white border border-[#eee5ce] rounded-xl shadow-xl p-2 opacity-0 invisible translate-y-3 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300">

                                        {link.dropdown.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                className="block px-4 py-3 text-sm text-gray-600 rounded-lg hover:bg-[#faf7ef] hover:text-[#A98A32] transition-colors"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}

                                    </div>
                                )}

                            </div>
                        ))}

                    </div>

                    {/* CTA */}
                    <div className="hidden lg:block">
                        <Link
                            href="/bulk-enquiry"
                            className="flex items-center gap-2 bg-[#A98A32] hover:bg-[#8E7227] text-white px-5 py-3 rounded-md text-sm font-semibold transition-all duration-300"
                        >
                            Request Bulk Quote
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="lg:hidden p-2 text-[#A98A32]"
                        aria-label="Toggle navigation"
                    >
                        {mobileOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>

                </div>

                {/* Mobile Navigation */}
                <div
                    className={`lg:hidden overflow-hidden transition-all duration-300 ${mobileOpen
                        ? "max-h-[600px] opacity-100 pb-5"
                        : "max-h-0 opacity-0"
                        }`}
                >
                    <div className="border-t border-[#eee5ce] pt-3">

                        {navLinks.map((link) => (
                            <div key={link.name}>

                                <div className="flex items-center justify-between">
                                    <Link
                                        href={link.href}
                                        onClick={() => !link.dropdown && setMobileOpen(false)}
                                        className="block py-3 text-sm font-medium text-gray-700 hover:text-[#A98A32]"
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
                                            className="p-2 text-[#A98A32]"
                                            aria-label={`Toggle ${link.name}`}
                                        >
                                            <ChevronDown
                                                size={18}
                                                className={`transition-transform ${activeDropdown === link.name
                                                    ? "rotate-180"
                                                    : ""
                                                    }`}
                                            />
                                        </button>
                                    )}
                                </div>

                                {link.dropdown && activeDropdown === link.name && (
                                    <div className="pl-5 border-l-2 border-[#A98A32] mb-2">
                                        {link.dropdown.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                onClick={() => setMobileOpen(false)}
                                                className="block py-2 text-sm text-gray-500 hover:text-[#A98A32]"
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
                            className="mt-4 flex items-center justify-center gap-2 bg-[#A98A32] text-white py-3 rounded-md font-semibold text-sm"
                        >
                            Request Bulk Quote
                            <ArrowUpRight size={17} />
                        </Link>

                    </div>
                </div>

            </nav>
        </header>
    );
}
