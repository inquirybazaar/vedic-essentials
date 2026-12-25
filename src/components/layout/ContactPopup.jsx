"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
    X,
    Phone,
    Mail,
    MapPin,
    Instagram,
    Facebook,
    Youtube,
    Linkedin,
    ArrowUpRight,
    Send,
    CheckCircle2,
} from "lucide-react";
import Form from "./Form";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

const socials = [
    {
        name: "Facebook",
        icon: FaFacebook,
        url: "https://www.facebook.com/officialgoldentree",
    },
    {
        name: "Instagram",
        icon: FaInstagram,
        url: "https://www.instagram.com/officialgoldentree/",
    },
    {
        name: "YouTube",
        icon: FaYoutube,
        url: "https://youtube.com/@goldentreepremium",
    },
    {
        name: "LinkedIn",
        icon: FaLinkedin,
        url: "https://www.linkedin.com/in/vedic-essentials-5a0724333/",
    },
];

export default function ContactPopup({
    open,
    onClose,
    productName = "",
}) {
    const closePopup = () => {
        onClose?.();
    };

    return (
        <>
            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/70 p-2 backdrop-blur-sm sm:p-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onMouseDown={(e) => {
                            if (e.target === e.currentTarget) {
                                closePopup();
                            }
                        }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 35, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 25, scale: 0.97 }}
                            transition={{ duration: 0.35 }}
                            className="relative my-auto grid w-full max-w-5xl overflow-hidden bg-[#FAF9F5] shadow-2xl md:grid-cols-[0.85fr_1.15fr]"
                        >
                            {/* Close Button */}
                            <button
                                type="button"
                                onClick={closePopup}
                                aria-label="Close enquiry form"
                                className="absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full bg-white text-[#193D30] shadow-md transition hover:bg-[#D9BC72]"
                            >
                                <X size={18} />
                            </button>

                            {/* LEFT PANEL */}
                            <div className="relative flex flex-col justify-between overflow-hidden bg-[#193D30] p-4 text-[#FAF0DF] sm:p-5">

                                <div className="absolute -right-24 -top-20 h-72 w-72 rounded-full border border-[#D9BC72]/20" />
                                <div className="absolute -bottom-28 -left-24 h-72 w-72 rounded-full border border-[#D9BC72]/20" />

                                <div className="relative z-10">
                                    <div className="flex items-center justify-center">
                                        <img
                                            src="/logo-1.webp"
                                            alt="Golden Tree Premium"
                                            className="mb-5 h-30 w-auto object-contain"
                                        />
                                    </div>

                                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#D9BC72]">
                                        Let's Connect
                                    </span>

                                    <h2 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">
                                        Let's Make
                                        <span className="block text-[#D9BC72]">
                                            Something Great.
                                        </span>
                                    </h2>
                                </div>

                                {/* Contact Details */}
                                <div className="relative z-10 mt-4 space-y-4">
                                    <a
                                        href="tel:+918750501570"
                                        className="flex items-center gap-4"
                                    >
                                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#D9BC72]/40 text-[#D9BC72]">
                                            <Phone size={16} />
                                        </span>

                                        <div>
                                            <span className="block text-[9px] uppercase tracking-widest text-white/45">
                                                Call Us
                                            </span>
                                            <span className="mt-1 block text-xs">
                                                +91 87505 01570
                                            </span>
                                        </div>
                                    </a>

                                    <a
                                        href="mailto:care.vedicessentials@gmail.com"
                                        className="flex items-center gap-4"
                                    >
                                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#D9BC72]/40 text-[#D9BC72]">
                                            <Mail size={16} />
                                        </span>

                                        <div>
                                            <span className="block text-[9px] uppercase tracking-widest text-white/45">
                                                Email Us
                                            </span>
                                            <span className="mt-1 block break-all text-xs">
                                                care.vedicessentials@gmail.com
                                            </span>
                                        </div>
                                    </a>

                                    <div className="flex items-start gap-4">
                                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#D9BC72]/40 text-[#D9BC72]">
                                            <MapPin size={16} />
                                        </span>

                                        <div>
                                            <span className="block text-[9px] uppercase tracking-widest text-white/45">
                                                Visit Our Office
                                            </span>
                                            <span className="mt-1 block text-xs leading-6">
                                                110, Khasra No. 42/17/3,
                                                Village Badli, North West Delhi
                                                - 110042
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Social Icons */}
                                <div className="relative z-10 mt-5 border-t border-white/15 pt-1">
                                    <span className="text-[9px] uppercase tracking-[0.2em] text-white/50">
                                        Follow Our Journey
                                    </span>

                                    <div className="mt-1 flex gap-3">
                                        {socials.map((social) => {
                                            const Icon = social.icon;

                                            return (
                                                <a
                                                    key={social.name}
                                                    href={social.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={social.name}
                                                    className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white transition hover:border-[#D9BC72] hover:bg-[#D9BC72] hover:text-[#193D30]"
                                                >
                                                    <Icon size={15} />
                                                </a>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* RIGHT PANEL */}
                            <div className="relative bg-[#FAF9F5] p-6 sm:p-8">

                                <span className="text-[10px] uppercase tracking-[0.25em] text-[#A4863B]">
                                    Enquiry Form
                                </span>

                                <h3 className="font-serif text-3xl font-bold text-[#193D30] sm:text-4xl">
                                    Send Us A Message
                                </h3>

                                <p className="mt-1 text-xs leading-6 text-[#77776B]">
                                    Fill in your details and our team will get
                                    back to you shortly.
                                </p>

                                <Form productName={productName} />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}