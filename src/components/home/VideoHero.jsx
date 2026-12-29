
'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

export default function VideoHero() {
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;

        if (video) {
            video.playbackRate = 1.6;
            video.play().catch(() => { });
        }
    }, []);

    return (
        <section className="relative w-full h-screen min-h-[600px] overflow-hidden">

            {/* Background Video */}
            <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
            >
                <source
                    src="/videos/Date seed to date palm.mp4"
                    type="video/mp4"
                />
            </video>

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/10 z-[1]" />

            {/* Hero Content */}
            <div className="absolute inset-0 z-[2] flex flex-col items-center justify-end text-center py-6 px-4">

                <h1 className="hero-heading text-white uppercase leading-[0.85]">
                    <span className="block">
                        Premium Dates. Global Sourcing.
                    </span>

                    <span className="block mt-2">
                        Reliable Bulk Supply.
                    </span>
                </h1>

                <p className="hero-subheading text-white uppercase mt-7 max-w-[700px]">
                    Premium Dates, Nuts, Dry Fruits and Seeds Thoughtfully
                    Selected for Quality Freshness and Everyday Value
                </p>

                <Link
                    href="/our-products"
                    className="mt-5 bg-white text-[#171717] rounded-full px-11 py-5 text-sm font-bold tracking-wider uppercase transition-all duration-300 hover:bg-black hover:text-white"
                >
                   Our Collection
                </Link>

            </div>
        </section>
    );
}
