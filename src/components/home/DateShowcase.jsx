
"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const bowls = [
    {
        name: "Ajwa Dates",
        image: "/bowl-1.webp",
        description: "Finest Dates of Saudi Arabia",
    },
    {
        name: "Sukkari Dates",
        image: "/bowl-2.webp",
        description: "Naturally Soft & Sweet",
    },
    {
        name: "Mabroom Dates",
        image: "/bowl-3.webp",
        description: "Premium Quality Dates",
    },
    {
        name: "Medjoul Dates",
        image: "/bowl-4.webp",
        description: "Rich, Naturally Delicious",
    },
];

export default function DateShowcase() {
    return (
        <section className="relative isolate min-h-[680px] h-screen w-full overflow-hidden bg-[#FAF0DF]">

            {/* Background Image */}
            <div
                className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('/bg.webp')",
                }}
            />

            {/* Product Showcase */}
            <div className="relative mx-auto flex h-full w-full max-w-[1600px] flex-col justify-end px-4 pb-8 sm:px-8 sm:pb-10 lg:px-12 lg:pb-5">

                <Swiper
                    modules={[Autoplay]}
                    slidesPerView={1}
                    centeredSlides={true}
                    spaceBetween={10}
                    loop={true}
                    speed={1000}
                    grabCursor={true}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    breakpoints={{
                        480: {
                            slidesPerView: 1.3,
                            spaceBetween: 12,
                        },
                        640: {
                            slidesPerView: 2,
                            spaceBetween: 20,
                        },
                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 25,
                        },
                    }}
                    className="date-bowl-swiper w-full"
                >
                    {bowls.map((bowl, index) => (
                        <SwiperSlide key={bowl.name}>
                            {({ isActive }) => (
                                <motion.div
                                    className="group flex h-full flex-col items-center justify-end"
                                >
                                    {/* Bowl Image */}
                                    <motion.div
                                        animate={{
                                            scale: isActive ? 1.1 : 0.82,
                                            y: isActive ? -8 : 0,
                                        }}
                                        transition={{
                                            duration: 0.7,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                        className="flex flex-col h-[340px] w-full items-end justify-center sm:h-[390px] lg:h-[430px]"
                                    >
                                        <img
                                            src={bowl.image}
                                            alt={bowl.name}
                                            draggable="false"
                                            className="h-full w-full object-contain object-bottom drop-shadow-[0_12px_12px_rgba(60,35,15,0.12)]"
                                        />
                                        {/* Product Name */}
                                        <div className="relative z-10 flex h-[48px] w-full shrink-0 items-center justify-center text-center">
                                            <h3 className="whitespace-nowrap font-serif text-xl font-bold text-[#193D30] sm:text-2xl lg:text-[27px]">
                                                {bowl.name}
                                            </h3>
                                        </div>
                                    </motion.div>

                                </motion.div>
                            )}
                        </SwiperSlide>
                    ))}
                </Swiper>

            </div>

            <style jsx global>{`
              .date-bowl-swiper {
    width: 100%;
    overflow: visible !important;
    padding: 20px 0 10px;
}

.date-bowl-swiper .swiper-wrapper {
    align-items: stretch;
}

.date-bowl-swiper .swiper-slide {
    height: auto;
    position: relative;
    overflow: visible;
}

.date-bowl-swiper .swiper-slide-active {
    z-index: 3;
}

.date-bowl-swiper .swiper-slide-prev,
.date-bowl-swiper .swiper-slide-next {
    z-index: 1;
}

@media (max-width: 640px) {
    .date-bowl-swiper {
        padding-bottom: 15px;
    }
}
            `}</style>

        </section>
    );
}
