
"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

import "swiper/css";
import "swiper/css/effect-coverflow";

const reels = [
    { id: "70VeRWxJT-U" },
    { id: "Jnn3BVVPnTU" },
    { id: "p-eIyt3cy4c" },
    { id: "PmohAjEFA3A" },
    { id: "_Mok8-CTVK0" },
    { id: "ldtNPUcXaM4" },
    { id: "EHYT0jRShcU" },
    { id: "ldtNPUcXaM4" },
    { id: "EHYT0jRShcU" },
];

export default function VideoReels() {
    const swiperRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="relative w-full overflow-hidden bg-[#FAF9F6] py-10 sm:py-12 lg:py-15">

            {/* Heading */}
            <div className="mx-auto max-w-[1300px] px-5 text-center">

                <div className="flex items-center justify-center gap-3">
                    <span className="h-px w-8 bg-[#A4863B]" />

                    <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#A4863B]">
                        GOLDEN TREE PREMIUM
                    </span>

                    <span className="h-px w-8 bg-[#A4863B]" />
                </div>

                <h2 className="font-serif text-3xl leading-tight text-[#193D30] sm:text-4xl md:text-5xl">
                    A Glimpse Into Our World
                </h2>
            </div>

            {/* Reel Gallery */}
            <div className="relative mx-auto w-full max-w-[1500px] px-0 sm:px-5">

                <Swiper
                    modules={[Autoplay, EffectCoverflow]}
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                        setActiveIndex(swiper.realIndex);
                    }}
                    onSlideChange={(swiper) => {
                        setActiveIndex(swiper.realIndex);
                    }}
                    effect="coverflow"
                    centeredSlides={true}
                    slidesPerView="auto"
                    loop={true}
                    loopAdditionalSlides={7}
                    initialSlide={2}
                    speed={850}
                    grabCursor={true}
                    watchSlidesProgress={true}

                    coverflowEffect={{
                        rotate: 0,
                        stretch: -35,
                        depth: 180,
                        modifier: 1.5,
                        slideShadows: false,
                    }}

                    autoplay={{
                        delay: 50000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}

                    className="golden-reels !overflow-visible"
                >

                    {reels.map((reel, index) => {
                        const isActive = activeIndex === index;

                        return (
                            <SwiperSlide
                                key={reel.id}
                                className="!h-[300px] !w-[180px] sm:!h-[350px] sm:!w-[200px] md:!h-[400px] md:!w-[220px]"
                            >

                                <div className={`relative h-full w-full overflow-hidden rounded-[15px] bg-[#193D30] transition-all duration-700 ${isActive
                                    ? "shadow-[0_20px_55px_rgba(25,61,48,0.22)]"
                                    : "shadow-lg"
                                    }`}>

                                    {isActive ? (

                                        <iframe
                                            key={reel.id}
                                            src={`https://www.youtube-nocookie.com/embed/${reel.id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${reel.id}&playsinline=1&rel=0&modestbranding=1`}
                                            title={`Golden Tree Video ${index + 1}`}
                                            className="absolute inset-0 h-full w-full border-0"
                                            allow="autoplay; encrypted-media; picture-in-picture"
                                            allowFullScreen
                                        />

                                    ) : (

                                        <img
                                            src={`https://img.youtube.com/vi/${reel.id}/hqdefault.jpg`}
                                            alt={`Golden Tree video ${index + 1}`}
                                            loading="lazy"
                                            className="h-full w-full object-cover"
                                        />

                                    )}

                                    {/* Side video overlay */}
                                    {!isActive && (
                                        <div className="pointer-events-none absolute inset-0 bg-[#193D30]/20" />
                                    )}

                                    {/* Active play indicator */}
                                    {isActive && (
                                        <div className="pointer-events-none absolute bottom-4 right-4 z-10 flex size-9 items-center justify-center rounded-full bg-white/90 text-[#193D30] shadow-lg">
                                            <Play size={15} fill="currentColor" />
                                        </div>
                                    )}

                                </div>

                            </SwiperSlide>
                        );
                    })}

                </Swiper>

            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-5">

                <button
                    onClick={() => swiperRef.current?.slidePrev()}
                    aria-label="Previous video"
                    className="grid size-11 place-items-center rounded-full border border-[#DCDDD4] text-[#193D30] transition-all duration-300 hover:border-[#193D30] hover:bg-[#193D30] hover:text-white"
                >
                    <ChevronLeft size={19} />
                </button>

                <div className="flex items-center gap-2">
                    <span className="font-serif text-lg text-[#193D30]">
                        {String(activeIndex + 1).padStart(2, "0")}
                    </span>

                    <span className="text-xs text-[#A6A69B]">/</span>

                    <span className="text-xs text-[#99998E]">
                        {String(reels.length).padStart(2, "0")}
                    </span>
                </div>

                <button
                    onClick={() => swiperRef.current?.slideNext()}
                    aria-label="Next video"
                    className="grid size-11 place-items-center rounded-full bg-[#193D30] text-white transition-all duration-300 hover:bg-[#A4863B]"
                >
                    <ChevronRight size={19} />
                </button>

            </div>

            <style jsx global>{`
                .golden-reels {
                    perspective: 1400px;
                    padding: 25px 0 35px;
                }

                .golden-reels .swiper-slide {
                    opacity: 0.75;
                    transition:
                        opacity 0.8s ease,
                        filter 0.8s ease;
                    filter: saturate(0.85);
                }

                .golden-reels .swiper-slide-active {
                    opacity: 1;
                    z-index: 10;
                    filter: saturate(1);
                }

                .golden-reels .swiper-slide-prev,
                .golden-reels .swiper-slide-next {
                    opacity: 0.95;
                }

                .golden-reels iframe {
                    pointer-events: none;
                }

                @media (max-width: 640px) {
                    .golden-reels {
                        padding: 20px 0 25px;
                    }
                }
            `}</style>

        </section>
    );
}
