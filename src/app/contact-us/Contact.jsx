
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Phone,
    Mail,
    MapPin,
    ArrowUpRight,
    Send,
    MessageCircle,
    Clock,
    CheckCircle2,
} from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import Image from "next/image";
import Form from "@/components/layout/Form";
import AvailableOn from "@/components/home/AvailableOn";

const socialLinks = [
    {
        name: "Facebook",
        href: "https://www.facebook.com/officialgoldentree",
        icon: FaFacebook,
    },
    {
        name: "Instagram",
        href: "https://www.instagram.com/officialgoldentree/",
        icon: FaInstagram,
    },
    {
        name: "YouTube",
        href: "https://youtube.com/@goldentreepremium",
        icon: FaYoutube,
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/vedic-essentials-5a0724333/",
        icon: FaLinkedin,
    },
];

const serif = "font-serif";
export default function Contact() {


    return (
        <main className="overflow-hidden bg-[#FAF9F5] text-[#193D30]">
            <section className="relative flex min-h-[350px] items-center justify-center overflow-hidden bg-[#193D30] sm:min-h-[450px]">

                {/* Background image */}
                <Image
                    src="/4.webp"
                    alt="Golden Tree Premium dates and date palm plantation"
                    fill
                    unoptimized
                    priority
                    sizes="100vw"
                    className="object-cover"
                />

                {/* Dark green overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#102D23]/35 via-[#193D30]/45 to-[#102D23]/60" />

                <div className="relative z-10 mx-auto max-w-4xl px-5 pt-20 text-center">

                    <span className="inline-flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#D9BC72] sm:text-[10px]">
                        <span className="h-px w-7 bg-[#D9BC72]" />
                        We'd Love To Hear From You
                        <span className="h-px w-7 bg-[#D9BC72]" />
                    </span>

                    <h1 className={`${serif} mt-5 text-5xl font-semibold text-[#FAF0DF] sm:text-6xl lg:text-7xl`}>
                        Contact Us
                    </h1>

                    <p className="mx-auto mt-5 max-w-3xl text-xs leading-7 text-white/80 sm:text-base">
                        Have a question about our premium dates, bulk orders
                        or business partnerships? Get in touch with our team.
                        We would be happy to assist you.
                    </p>
                </div>
            </section>

            <section className="relative px-5 py-10 sm:px-8 lg:px-14 lg:py-15">
                <div className="mx-auto grid max-w-[1300px] gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
                    {/* LEFT - FORM */}
                    <div className="border border-[#E9E0CD] bg-white p-4 shadow-[0_10px_40px_rgba(25,61,48,0.04)] sm:p-6 lg:p-8">

                        <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#A4863B]">
                            Send Us A Message
                        </span>

                        <h2 className="mt-3 font-serif text-3xl font-bold text-[#193D30] sm:text-4xl">
                            Let's Start A Conversation.
                        </h2>

                        <p className="mt-3 text-xs leading-6 text-[#77776B]">
                            Fill out the form below and tell us how we can
                            help you. Our team will be happy to connect.
                        </p>

                        <Form />
                    </div>

                    {/* RIGHT - CONTACT INFORMATION */}
                    <div className="flex flex-col justify-center">
                        <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#A4863B]">
                            Get In Touch
                        </span>

                        <h2 className="mt-1 font-serif text-3xl font-bold leading-tight text-[#193D30] sm:text-4xl">
                            We're Here To
                            <br />
                            Help You.
                        </h2>

                        {/* CONTACT DETAILS */}
                        <div className="mt-5 space-y-5">

                            {/* PHONE */}
                            <a
                                href="tel:+918750501570"
                                className="group flex items-center gap-4"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#193D30] text-[#D9BC72] transition group-hover:bg-[#A4863B] group-hover:text-white">
                                    <Phone size={19} />
                                </div>

                                <div>
                                    <p className="text-[9px] font-semibold uppercase tracking-widest text-[#A4863B]">
                                        Phone
                                    </p>

                                    <p className="mt-1 text-sm font-semibold text-[#193D30]">
                                        +91 87505 01570
                                    </p>
                                </div>

                            </a>

                            {/* EMAIL */}
                            <a
                                href="mailto:care.vedicessentials@gmail.com"
                                className="group flex items-center gap-4"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#193D30] text-[#D9BC72] transition group-hover:bg-[#A4863B] group-hover:text-white">
                                    <Mail size={19} />
                                </div>

                                <div>
                                    <p className="text-[9px] font-semibold uppercase tracking-widest text-[#A4863B]">
                                        Email Address
                                    </p>

                                    <p className="mt-1 break-all text-sm font-semibold text-[#193D30]">
                                        care.vedicessentials@gmail.com
                                    </p>
                                </div>

                            </a>

                        </div>

                        {/* ADDRESS CARDS */}
                        <div className="mt-5 grid gap-4 sm:grid-cols-2">

                            <div className="border border-[#E9E0CD] bg-white p-5">
                                <div className="flex h-10 w-10 items-center justify-center bg-[#E9E8D5] text-[#193D30]">
                                    <MapPin size={19} />
                                </div>

                                <h3 className="mt-4 font-serif text-lg font-bold text-[#193D30]">
                                    Office Address
                                </h3>

                                <p className="mt-2 text-[11px] leading-6 text-[#77776B]">
                                    Vedic Essentials, 110, Khasra No. 42/17/3,
                                    Village Badli, North West Delhi - 110042
                                </p>

                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=Vedic+Essentials+110+Khasra+No+42%2F17%2F3+Village+Badli+North+West+Delhi+110042"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-4 inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wider text-[#A4863B] hover:text-[#193D30]"
                                >
                                    Get Directions
                                    <ArrowUpRight size={13} />
                                </a>
                            </div>


                            <div className="border border-[#E9E0CD] bg-white p-5">
                                <div className="flex h-10 w-10 items-center justify-center bg-[#E9E8D5] text-[#193D30]">
                                    <MapPin size={19} />
                                </div>

                                <h3 className="mt-4 font-serif text-lg font-bold text-[#193D30]">
                                    Manufacturing Address
                                </h3>

                                <p className="mt-2 text-[11px] leading-6 text-[#77776B]">
                                    G-5, Phase - 3, Badli Industrial Area,
                                    Badli, New Delhi - 110042
                                </p>

                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=G-5+Phase+3+Badli+Industrial+Area+New+Delhi+110042"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-4 inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wider text-[#A4863B] hover:text-[#193D30]"
                                >
                                    Get Directions
                                    <ArrowUpRight size={13} />
                                </a>
                            </div>

                        </div>

                        {/* SOCIAL MEDIA */}
                        <div className="mt-5 border-t border-[#E9E0CD] pt-2">

                            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#A4863B]">
                                Follow Golden Tree Premium
                            </p>

                            <div className="mt-2 flex items-center gap-3">

                                {socialLinks.map((social) => {
                                    const Icon = social.icon;

                                    return (
                                        <a
                                            key={social.name}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={social.name}
                                            className="flex h-10 w-10 items-center justify-center border border-[#E9E0CD] text-[#193D30] transition duration-300 hover:border-[#193D30] hover:bg-[#193D30] hover:text-[#D9BC72]"
                                        >
                                            <Icon size={17} />
                                        </a>
                                    );
                                })}

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <AvailableOn />

            <section className="bg-[#fff] px-5 py-8 sm:px-8 lg:px-14 lg:py-10">
                <div className="mx-auto max-w-[1250px]">
                    <div className="mb-5 text-center">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#A4863B]">
                            Find Our Location
                        </span>

                        <h2 className="mt-1 font-serif text-3xl font-bold text-[#193D30] sm:text-4xl">
                            Visit Vedic Essentials
                        </h2>
                    </div>

                    <div className="overflow-hidden border-[5px] border-white bg-white shadow-lg">

                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13992.26576172239!2d77.1083791871582!3d28.747433199999993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d01cf3c0df983%3A0x7e84a173a3e8815e!2sVedic%20Essentials!5e0!3m2!1sen!2sus!4v1798097463548!5m2!1sen!2sus"
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                            title="Vedic Essentials Google Maps Location"
                            className="block min-h-[350px] w-full sm:min-h-[450px]"
                        />

                    </div>
                </div>
            </section>
        </main>
    );
}
