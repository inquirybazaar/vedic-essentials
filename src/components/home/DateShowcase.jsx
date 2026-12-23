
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
        <section className="relative isolate w-full overflow-hidden bg-[#FAF0DF] h-[100vh]">

            {/* Background */}
            <div
                className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('/bg.webp')",
                }}
            />

            <div className="relative mx-auto w-full max-w-[1500px] px-4 pb-12 pt-[230px] sm:px-8 sm:pb-16 sm:pt-[245px] lg:px-10 lg:pb-20 lg:pt-[300px]">

                <Swiper
                    modules={[Autoplay]}
                    slidesPerView={1}
                    spaceBetween={10}
                    loop
                    speed={1000}
                    grabCursor
                    autoplay={{
                        delay: 3500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    breakpoints={{
                        480: {
                            slidesPerView: 1.5,
                            spaceBetween: 15,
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
                    className="date-bowl-swiper"
                >
                    {bowls.map((bowl, index) => (
                        <SwiperSlide key={bowl.name}>

                            <motion.div
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.7,
                                    delay: index * 0.1,
                                }}
                                className="group flex flex-col relative items-center justify-center"
                            >
                                {/* Bowl Image */}
                                <motion.div
                                    whileHover={{
                                        y: -7,
                                        scale: 1.035,
                                    }}
                                    transition={{
                                        duration: 0.4,
                                        ease: "easeOut",
                                    }}
                                    className="flex absolute top-15 h-[245px] w-full items-end justify-center sm:h-[265px] lg:h-[290px]"
                                >
                                    <img
                                        src={bowl.image}
                                        alt={bowl.name}
                                        draggable="false"
                                        className="h-[100%] w-full object-contain object-bottom drop-shadow-[0_12px_12px_rgba(60,35,15,0.12)]"
                                    />
                                </motion.div>

                                {/* Product Name */}
                                <div className="absolute top-86 z-10 text-center">
                                    <h3 className="font-serif text-xl font-bold text-[#193D30] sm:text-2xl">
                                        {bowl.name}
                                    </h3>
                                </div>
                            </motion.div>
                        </SwiperSlide>
                    ))}
                </Swiper>

            </div>

            <style jsx global>{`
                .date-bowl-swiper {
                    width: 100%;
                    overflow: visible !important;
                    padding: 0 0 12px;
                }

                .date-bowl-swiper .swiper-slide {
                    height: auto;
                }

                .date-bowl-swiper .swiper-wrapper {
                    align-items: stretch;
                }

                @media (max-width: 639px) {
                    .date-bowl-swiper {
                        padding-bottom: 20px;
                    }
                }
            `}</style>
        </section>
    );
}
