
"use client";

const platforms = [
    { name: "Amazon", image: "/available-on/1.webp" },
    { name: "Flipkart", image: "/available-on/2.webp" },
    { name: "Meesho", image: "/available-on/3.webp" },
    { name: "Swiggy Instamart", image: "/available-on/4.webp" },
    { name: "Vishal Mega Mart", image: "/available-on/5.webp" },
    { name: "Big Basket", image: "/available-on/6.webp" },
    { name: "Blinkit", image: "/available-on/7.webp" },
    { name: "Country Delight", image: "/available-on/8.webp" },
    { name: "Milk Basket", image: "/available-on/9.webp" },
];

export default function AvailableOn() {
    return (
        <section className="w-full overflow-hidden border-y border-[#eae9e3] bg-white py-2">

            <div className="mx-auto flex max-w-[1500px] items-center gap-6 px-5 sm:gap-12 sm:px-10 lg:px-16">

                {/* LEFT LABEL */}
                <div className="shrink-0">
                    <span className="text-[10px] font-semibold uppercase tracking-[2px] text-[#193D30] sm:text-xs">
                        Available On
                    </span>
                </div>

                {/* MARQUEE */}
                <div className="group relative min-w-0 flex-1 overflow-hidden">

                    <div className="available-track flex w-max">

                        {/* FIRST GROUP */}
                        <div className="flex shrink-0 items-center gap-10 pr-10 sm:gap-16 sm:pr-16">
                            {platforms.map((platform, index) => (
                                <div
                                    key={`first-${index}`}
                                    className="flex h-9 w-24 shrink-0 items-center justify-center sm:h-15 sm:w-auto"
                                >
                                    <img
                                        src={platform.image}
                                        alt={platform.name}
                                        draggable="false"
                                        className="object-contain h-full w-full"
                                    />
                                </div>
                            ))}
                        </div>

                        {/* DUPLICATE GROUP */}
                        <div
                            aria-hidden="true"
                            className="flex shrink-0 items-center gap-10 pr-10 sm:gap-16 sm:pr-16"
                        >
                            {platforms.map((platform, index) => (
                                <div
                                    key={`second-${index}`}
                                    className="flex h-9 w-24 shrink-0 items-center justify-center sm:h-15 sm:w-auto"
                                >
                                    <img
                                        src={platform.image}
                                        alt=""
                                        draggable="false"
                                        className="object-contain h-full w-full"
                                    />
                                </div>
                            ))}
                        </div>

                    </div>
                </div>

            </div>

            <style jsx global>{`
                .available-track {
                    animation: availableScroll 30s linear infinite;
                    will-change: transform;
                }

                .available-track:hover {
                    animation-play-state: paused;
                }

                @keyframes availableScroll {
                    0% {
                        transform: translate3d(0, 0, 0);
                    }
                    100% {
                        transform: translate3d(-50%, 0, 0);
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .available-track {
                        animation: none;
                    }
                }
            `}</style>

        </section>
    );
}
