
"use client";

import Link from "next/link";
import {
    ArrowUpRight,
    ArrowRight,
    Phone,
    Mail,
} from "lucide-react";

import {
    FaFacebook,
    FaInstagram,
    FaLinkedin,
    FaYoutube,
} from "react-icons/fa";
import { usePathname } from "next/navigation";
import ContactPopup from "./ContactPopup";
import { useState } from "react";

const footerLinks = [
    {
        title: "ABOUT US",
        links: [
            { name: "Our Story", href: "/about-us" },
            { name: "Our Values", href: "/about-us#values" },
            { name: "Quality & Sourcing", href: "/quality" },
            { name: "Certifications", href: "/quality" },
        ],
    },
    {
        title: "PRODUCTS",
        links: [
            { name: "Ajwa Dates", href: "/our-products" },
            { name: "Medjoul Dates", href: "/our-products" },
            { name: "Safawi Dates", href: "/our-products" },
            { name: "Kimia Dates", href: "/our-products" },
            { name: "Sukkari Dates", href: "/our-products" },
        ],
    },
    {
        title: "BUSINESS",
        links: [
            { name: "Bulk Orders & Export", href: "/bulk-orders" },
            { name: "Private Labeling", href: "/private-labeling" },
            { name: "Distribution", href: "/distribution" },
            { name: "Trade Enquiry", href: "/contact-us" },
        ],
    },
    {
        title: "QUICK LINKS",
        links: [
            { name: "FAQs", href: "/faq" },
            { name: "Blog & Articles", href: "/blogs" },
            { name: "Contact Us", href: "/contact-us" },
            { name: "Privacy Policy", href: "/privacy-policy" },
        ],
    },
];

const socials = [
    {
        icon: FaFacebook,
        href: "https://www.facebook.com/officialgoldentree",
        label: "Facebook",
    },
    {
        icon: FaInstagram,
        href: "https://www.instagram.com/officialgoldentree/",
        label: "Instagram",
    },
    {
        icon: FaYoutube,
        href: "https://youtube.com/@goldentreepremium",
        label: "YouTube",
    },
    {
        icon: FaLinkedin,
        href: "https://www.linkedin.com/in/vedic-essentials-5a0724333/",
        label: "LinkedIn",
    },
];

export default function Footer() {
    const pathname = usePathname();
    const [contactOpen, setContactOpen] = useState(false);
    if (pathname.startsWith("/admin")) {
        return null; // Don't render the navbar on admin or dashboard pages
    }
    return (
        <>
            <footer
                className="relative w-full overflow-hidden bg-[#063B2B] bg-cover bg-top bg-no-repeat"
                style={{
                    backgroundImage: "url('/footer.webp')",
                    backgroundSize: "100% 100%",
                }}
            >
                {/* CTA SECTION */}
                <section className="relative flex min-h-[370px] flex-col items-center justify-center px-5 pb-20 pt-16 text-center sm:min-h-[420px] sm:pt-20">

                    <div className="relative z-10 mx-auto max-w-[900px]">

                        <div className="mb-5 flex items-center justify-center gap-4">
                            <span className="h-px w-10 bg-[#A4863B]" />

                            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#A4863B]">
                                Let's Work Together
                            </span>

                            <span className="h-px w-10 bg-[#A4863B]" />
                        </div>

                        <h2 className="font-semibold text-4xl leading-[1.1] text-[#193D30] sm:text-5xl md:text-6xl">
                            Partner with Golden
                            <br className="hidden sm:block" />
                            Tree Premium.
                        </h2>

                        <p className="mx-auto mt-5 max-w-[650px] text-sm leading-7 text-[#35483D] sm:text-base">
                            Enquire for bulk orders, distribution opportunities
                            or business collaboration.
                        </p>

                        <button onClick={() => setContactOpen(true)}
                            className="group mt-7 inline-flex items-center gap-5 rounded-full bg-[#A4863B] px-7 py-3.5 text-xs font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#193D30]"
                        >
                            Get in Touch

                            <span className="grid size-7 place-items-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-1">
                                <ArrowRight size={16} />
                            </span>
                        </button>

                    </div>
                </section>

                {/* MAIN FOOTER */}
                <div className="relative px-5 pb-7 pt-12 text-white sm:px-10 sm:pt-16 lg:px-16">

                    <div className="mx-auto max-w-[1500px]">

                        <div className="grid grid-cols-2 gap-x-7 gap-y-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr_1fr] lg:gap-10">

                            {/* BRAND */}
                            <div className="col-span-2 lg:col-span-1">

                                <Link href="/" className="inline-block">
                                    <img
                                        src="/logo-1.webp"
                                        alt="Golden Tree Premium"
                                        className="h-auto w-[210px] object-contain"
                                    />
                                </Link>

                                <p className="mt-5 max-w-[270px] text-xs leading-7 text-white/70">
                                    Bringing you carefully selected premium
                                    dates and natural goodness with a
                                    commitment to quality.
                                </p>

                                {/* Contact */}
                                <div className="mt-6 space-y-4">

                                    <a
                                        href="tel:+918750501570"
                                        className="flex items-center gap-3 text-xs text-white/80 transition-colors hover:text-[#D9BC72]"
                                    >
                                        <Phone size={15} className="shrink-0 text-[#D9BC72]" />
                                        +91 87505 01570
                                    </a>

                                    <a
                                        href="mailto:vedicessentials.sales@gmail.com"
                                        className="flex items-center gap-3 break-all text-xs text-white/80 transition-colors hover:text-[#D9BC72]"
                                    >
                                        <Mail size={15} className="shrink-0 text-[#D9BC72]" />
                                        vedicessentials.sales@gmail.com
                                    </a>

                                </div>
                            </div>

                            {/* FOOTER LINKS */}
                            {footerLinks.map((column) => (
                                <div key={column.title} className="justify-center flex flex-col">

                                    <h3 className="mb-6 text-[10px] font-bold tracking-[2px] text-[#D9BC72]">
                                        {column.title}
                                    </h3>

                                    <ul className="space-y-4">
                                        {column.links.map((link) => (
                                            <li key={link.name}>
                                                <Link
                                                    href={link.href}
                                                    className="group inline-flex items-center gap-1 text-xs text-white/75 transition-all duration-300 hover:translate-x-1 hover:text-[#D9BC72]"
                                                >
                                                    {link.name}

                                                    <ArrowUpRight
                                                        size={12}
                                                        className="opacity-0 transition-opacity group-hover:opacity-100"
                                                    />
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>

                                </div>
                            ))}

                        </div>

                        {/* BOTTOM BAR */}
                        <div className="mt-14 border-t border-white/25 pt-6">

                            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">

                                <p className="text-center text-[10px] text-white/65 sm:text-left">
                                    © {new Date().getFullYear()} Golden Tree Premium.
                                    All Rights Reserved.
                                </p>

                                {/* SOCIAL LINKS */}
                                <div className="flex items-center gap-5">

                                    <span className="text-xs text-white/75">
                                        Follow Us:
                                    </span>

                                    {socials.map((social) => {
                                        const Icon = social.icon;

                                        return (
                                            <a
                                                key={social.label}
                                                href={social.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={social.label}
                                                className="text-white/80 transition-all duration-300 hover:-translate-y-1 hover:text-[#D9BC72]"
                                            >
                                                <Icon size={19} />
                                            </a>
                                        );
                                    })}

                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </footer>

            <ContactPopup
                open={contactOpen}
                onClose={() => setContactOpen(false)}
                productName={"Bulk Dates Order"}
            />
        </>
    );
}
