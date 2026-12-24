
"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa6";

gsap.registerPlugin(useGSAP, ScrollTrigger);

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

export default function ScrollVideoSection() {
    const sectionRef = useRef(null);
    const videoRef = useRef(null);
    const durationRef = useRef(0);
    const VIDEO_START = 0; // Starting point in seconds
    const VIDEO_END = 5.8;   // Ending point in seconds

    useGSAP(
        () => {
            const section = sectionRef.current;
            const video = videoRef.current;

            if (!section || !video) return;

            let trigger;

            const updateDuration = () => {
                durationRef.current = Number.isFinite(video.duration)
                    ? video.duration
                    : 0;

                video.pause();
                video.currentTime = VIDEO_START;

                if (trigger) {
                    ScrollTrigger.refresh();
                }
            };

            const handleScroll = (self) => {
                const video = videoRef.current;

                video.pause();

                if (video.readyState >= 2 && durationRef.current > 0) {
                    const videoEnd = Math.min(VIDEO_END, durationRef.current);
                    const videoStart = Math.min(VIDEO_START, videoEnd);

                    const targetTime =
                        videoStart + self.progress * (videoEnd - videoStart);

                    if (Math.abs(video.currentTime - targetTime) > 0.04) {
                        video.currentTime = targetTime;
                    }
                }
            };

            video.pause();

            video.addEventListener("loadedmetadata", updateDuration);

            if (video.readyState >= 1) {
                updateDuration();
            }

            const mm = gsap.matchMedia();

            mm.add("(min-width: 768px)", () => {
                trigger = ScrollTrigger.create({
                    trigger: section,
                    start: "top top",
                    end: "+=2200",
                    pin: true,
                    scrub: 1,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    onUpdate: handleScroll,
                });

                return () => {
                    trigger?.kill();
                    trigger = null;
                };
            });

            mm.add("(max-width: 767px)", () => {
                trigger = ScrollTrigger.create({
                    trigger: section,
                    start: "top top",
                    end: "+=1400",
                    pin: true,
                    scrub: 0.6,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    onUpdate: handleScroll,
                });

                return () => {
                    trigger?.kill();
                    trigger = null;
                };
            });

            return () => {
                mm.revert();
                video.pause();
                video.removeEventListener(
                    "loadedmetadata",
                    updateDuration
                );
            };
        },
        { scope: sectionRef }
    );

    return (
        <section
            ref={sectionRef}
            id="golden-tree-scroll-story"
            className="relative h-screen min-h-[650px] overflow-hidden bg-[#193D30] text-white"
        >
            {/* Background Video */}
            <div className="absolute inset-0">
                <video
                    ref={videoRef}
                    src="/videos/dates-falling.mp4"
                    muted
                    playsInline
                    preload="auto"
                    poster="/dates-poster.webp"
                    controls={false}
                    disablePictureInPicture
                    className="absolute inset-0 h-full w-full object-cover"
                />

                {/* Premium overlays */}
                <div className="absolute inset-0 bg-[#10291F]/5" />

                <div className="absolute inset-0 bg-gradient-to-r from-[#10291F]/25 via-[#10291F]/10 to-transparent" />

                <div className="absolute inset-0 bg-gradient-to-t from-[#10291F]/10 via-transparent to-[#10291F]/5" />
            </div>

            {/* Main Content */}
            <div className="relative z-10 mx-auto flex h-full w-full max-w-[1500px] items-center px-6 sm:px-10 lg:px-20">
                <div className="max-w-2xl">

                    {/* Eyebrow */}
                    <div className="mb-7 flex items-center gap-3">
                        <span className="h-[2px] w-10 bg-[#D9BC72]" />

                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/90">
                            Vedic Essentials Premium
                        </span>
                    </div>

                    {/* Heading */}
                    <h2 className="font-serif text-[clamp(2.8rem,6vw,5rem)] leading-[1.05] tracking-[-0.035em]">
                        Nature's Finest.
                        <span className="block italic text-[#D9BC72]">
                            Perfectly Delivered.
                        </span>
                    </h2>

                    {/* CTA Buttons */}
                    <div className="mt-9 flex flex-wrap items-center gap-4">

                        <Link
                            href="/our-products"
                            className="group inline-flex items-center gap-3 rounded-full bg-[#D9BC72] px-7 py-4 text-sm font-semibold text-[#193D30] transition-all duration-300 hover:bg-[#FAF0DF]"
                        >
                            Explore Our Products

                            <ArrowUpRight
                                size={18}
                                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                            />
                        </Link>

                        <Link
                            href="/contact-us"
                            className="group inline-flex items-center gap-3 rounded-full border border-white/60 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#D9BC72] hover:bg-[#D9BC72] hover:text-[#193D30]"
                        >
                            Become a Distributor

                            <ArrowUpRight
                                size={18}
                                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                            />
                        </Link>

                    </div>
                </div>
            </div>


            <div className="absolute bottom-5 right-5 z-20 bg-[#193D30] px-4 py-3 shadow-xl">
                <div className="flex flex-col items-center gap-4">

                    <span className="text-[11px] flex gap-0.5 flex-col justify-center items-center font-medium uppercase tracking-[0.2em] text-[#D9BC72]">
                        Follow Us
                        <div className="h-0.5 w-10 bg-[#D9BC72]"></div>
                    </span>

                    <div className="flex gap-5">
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
                                    <Icon size={19} strokeWidth={1.7} />
                                </a>
                            );
                        })}
                    </div>

                </div>
            </div>


            {/* Bottom Brand Line */}
            <div className="absolute bottom-0 left-0 z-20 h-[2px] w-full bg-white/10">
                <div className="h-full w-full origin-left bg-[#D9BC72]" />
            </div>
        </section>
    );
}
