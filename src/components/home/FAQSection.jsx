
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import {
    Phone,
    MessageCircle,
    ArrowUpRight,
    Mail,
} from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
const faqs = [
    {
        question: "What types of dates does Golden Tree Premium offer?",
        answer:
            "Golden Tree Premium offers a carefully selected range of premium dates, including Ajwa, Kimia, Kimia Gold, Medjoul, Safawi, Mabroom and Sukkari dates."
    },
    {
        question: "Where are your dates sourced from?",
        answer:
            "Our dates are sourced from selected date-growing regions, with a focus on product quality, freshness and consistent standards."
    },
    {
        question: "Are your dates suitable for bulk orders?",
        answer:
            "Yes. We cater to bulk requirements for retailers, distributors, food businesses and other commercial buyers. Contact our team to discuss your requirements."
    },
    {
        question: "What packaging options are available?",
        answer:
            "We offer different packaging formats depending on the product, quantity and business requirements. Get in touch to explore suitable options."
    },
    {
        question: "Do you provide private-label packaging?",
        answer:
            "We welcome private-label enquiries. Share your brand requirements, preferred product range and packaging expectations with our team."
    },
    {
        question: "How can I place an order?",
        answer:
            "You can contact our sales team by phone or email to enquire about products, availability, pricing and order requirements."
    },
    {
        question: "How should dates be stored?",
        answer:
            "Store dates in a clean, dry and cool place. Follow the storage instructions mentioned on the respective product packaging."
    }
];

export default function FAQSection() {
    const [active, setActive] = useState(0);

    return (
        <section className="relative overflow-hidden bg-white py-10 sm:py-12 lg:py-15 border-y border-[#E8E6DE]">

            <div className="mx-auto max-w-[1450px] px-5 sm:px-10 lg:px-16">
                <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                    {/* LEFT CONTENT */}
                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="mb-2 flex items-center gap-3">
                                <span className="h-px w-9 bg-[#A4863B]" />
                                <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#A4863B]">
                                    HAVE QUESTIONS?
                                </span>
                            </div>

                            <h2 className="max-w-[430px] font-serif text-4xl leading-[1.15] text-[#193D30] sm:text-5xl lg:text-[58px]">
                                Everything you need to know.
                            </h2>

                            <p className="mt-6 max-w-[390px] text-sm leading-7 text-[#77776F]">
                                Find answers to common questions about our premium dates,
                                product range, packaging and business enquiries.
                            </p>

                            {/* Contact Card */}
                            <div className="mt-8 border border-[#EAE8DF] bg-[#FAF9F5] p-6 sm:p-7">

                                <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#A4863B]">
                                    STILL HAVE QUESTIONS?
                                </span>

                                <h3 className="mt-3 font-serif text-2xl text-[#193D30]">
                                    We're here to help.
                                </h3>

                                <p className="mt-2 text-xs leading-6 text-[#77776F]">
                                    Connect with our team for product information and
                                    business enquiries.
                                </p>

                                {/* Call & WhatsApp */}
                                <div className="mt-6 grid grid-cols-2 gap-3">

                                    <a
                                        href="tel:YOUR_PHONE_NUMBER"
                                        className="flex items-center justify-center gap-2 bg-[#193D30] px-3 py-3 text-xs font-semibold text-white transition-all hover:bg-[#A4863B]"
                                    >
                                        <Phone size={15} />
                                        Call Us
                                    </a>

                                    <a
                                        href="https://wa.me/YOUR_PHONE_NUMBER"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 border border-[#193D30] px-3 py-3 text-xs font-semibold text-[#193D30] transition-all hover:bg-[#193D30] hover:text-white"
                                    >
                                        <MessageCircle size={15} />
                                        WhatsApp
                                    </a>

                                </div>

                                {/* Social Links */}
                                <div className="mt-7 border-t border-[#E5E1D5] pt-5">

                                    <span className="text-[9px] font-bold uppercase tracking-[2px] text-[#A4863B]">
                                        FOLLOW GOLDEN TREE
                                    </span>

                                    <div className="mt-4 flex flex-wrap gap-3">

                                        {[
                                            {
                                                name: "Facebook",
                                                icon: FaFacebook,
                                                link: "https://www.facebook.com/officialgoldentree",
                                            },
                                            {
                                                name: "Instagram",
                                                icon: FaInstagram,
                                                link: "https://www.instagram.com/officialgoldentree/",
                                            },
                                            {
                                                name: "YouTube",
                                                icon: FaYoutube,
                                                link: "https://youtube.com/@goldentreepremium",
                                            },
                                            {
                                                name: "LinkedIn",
                                                icon: FaLinkedin,
                                                link: "https://www.linkedin.com/in/vedic-essentials-5a0724333/",
                                            },
                                        ].map((social) => {
                                            const Icon = social.icon;

                                            return (
                                                <a
                                                    key={social.name}
                                                    href={social.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={social.name}
                                                    title={social.name}
                                                    className="grid size-10 place-items-center rounded-full border border-[#DDD9CC] text-[#193D30] transition-all duration-300 hover:-translate-y-1 hover:border-[#193D30] hover:bg-[#193D30] hover:text-white"
                                                >
                                                    <Icon size={17} strokeWidth={1.7} />
                                                </a>
                                            );
                                        })}

                                    </div>
                                </div>

                            </div>
                        </motion.div>
                    </div>

                    {/* RIGHT FAQ ACCORDION */}
                    <div className="border-t border-[#E8E6DE]">

                        {faqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.4,
                                    delay: index * 0.06
                                }}
                                className={`border-b border-[#E8E6DE] ${active === index ? "bg-[#FAF9F5]" : "bg-white"
                                    }`}
                            >

                                <button
                                    onClick={() =>
                                        setActive(active === index ? -1 : index)
                                    }
                                    aria-expanded={active === index}
                                    className="flex w-full items-center justify-between gap-5 px-4 py-5 text-left sm:px-6 sm:py-6"
                                >

                                    <div className="flex items-start gap-4">
                                        <span className="mt-1 text-[10px] font-bold tracking-wider text-[#A4863B]">
                                            0{index + 1}
                                        </span>

                                        <span className={`text-sm font-semibold leading-6 transition-colors sm:text-base ${active === index
                                            ? "text-[#193D30]"
                                            : "text-[#373B35]"
                                            }`}>
                                            {faq.question}
                                        </span>
                                    </div>

                                    <span className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${active === index
                                        ? "bg-[#193D30] text-white"
                                        : "border border-[#DEDCCF] text-[#193D30]"
                                        }`}>
                                        {active === index
                                            ? <Minus size={15} />
                                            : <Plus size={15} />
                                        }
                                    </span>

                                </button>

                                <AnimatePresence initial={false}>
                                    {active === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="max-w-[620px] pb-6 pl-12 pr-5 text-xs leading-7 text-[#77776F] sm:pl-[68px] sm:pr-8 sm:text-sm">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                            </motion.div>
                        ))}

                    </div>
                </div>
            </div>
        </section>
    );
}
