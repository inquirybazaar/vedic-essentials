"use client";
import { useEffect, useRef } from "react";

/**
 * Fonts: Fraunces (already used in the hero) and Pacifico. Add this to your <head>:
 * <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,900,100&family=Pacifico&display=swap" rel="stylesheet" />
 */

const PLATES = [
    "/plates/ajwa.webp",
    "/plates/Fard.webp",
    "/plates/coco-dates.webp",
    "/plates/kalmi.webp",
    "/plates/seedless.webp",
    "/plates/sukkari.webp",
];

// How far the ring of plates turns while the section crosses the screen.
const ORBIT_TURN = 180;
// Where the ring stands when the section is exactly in the middle.
const ORBIT_REST = 17;
// Each plate spins 1.5x against the ring, so it looks like it is rolling.
const PLATE_SPIN = -1.5;
// Higher = the plates follow the scroll more tightly. Lower = softer glide.
const FOLLOW_SPEED = 7;

export default function CtaSection({
    kicker = "Pick your favourite",
    title = "Sweet",
    accent = "tooth?",
    buttonText = "Shop all dates",
    buttonHref = "/our-products",
    note = "Ajwa, Fard, Kalmi, Sukkari and more",
}) {
    const panelRef = useRef(null);
    const ringRef = useRef(null);

    // Turn the ring with the scroll. The angle is written straight to a CSS
    // variable, so React never re-renders while the page is moving.
    useEffect(() => {
        const panel = panelRef.current;
        const ring = ringRef.current;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

        let angle = null;
        let frame = 0;
        let lastTime = 0;

        const targetAngle = () => {
            if (reduceMotion.matches) return ORBIT_REST;
            const { top, height } = panel.getBoundingClientRect();
            const view = window.innerHeight;
            // 0 = just entering at the bottom, 1 = just gone at the top
            const progress = Math.min(1, Math.max(0, (view - top) / (view + height)));
            return ORBIT_REST + (progress - 0.5) * ORBIT_TURN;
        };

        const tick = (time) => {
            const target = targetAngle();
            const seconds = Math.min((time - lastTime) / 1000, 0.05);
            lastTime = time;

            angle += (target - angle) * (1 - Math.exp(-FOLLOW_SPEED * seconds));
            const settled = Math.abs(target - angle) < 0.02;
            if (settled) angle = target;

            ring.style.setProperty("--orbit", `${angle}deg`);
            frame = settled ? 0 : requestAnimationFrame(tick);
        };

        const wake = () => {
            if (frame) return;
            lastTime = performance.now();
            frame = requestAnimationFrame(tick);
        };

        // Start in the right place instead of spinning in on page load.
        angle = targetAngle();
        ring.style.setProperty("--orbit", `${angle}deg`);

        window.addEventListener("scroll", wake, { passive: true });
        window.addEventListener("resize", wake);
        reduceMotion.addEventListener("change", wake);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", wake);
            window.removeEventListener("resize", wake);
            reduceMotion.removeEventListener("change", wake);
        };
    }, []);

    return (
        <section className="w-full bg-[#193D30] [container-type:inline-size]">
            <div
                ref={panelRef}
                className="relative flex h-[165cqw] items-center justify-center overflow-hidden bg-[#F5EBDD] [--plate:36cqw] [--ring:66cqw] md:h-[53.3cqw] md:[--plate:15.2cqw] md:[--ring:38.9cqw]"
            >
                {/* The top-left corner is left square: the leaf there already hides it. */}
                <Leaves />

                {/* The ring of plates */}
                <div
                    ref={ringRef}
                    aria-hidden="true"
                    style={{ "--orbit": `${ORBIT_REST}deg` }}
                    className="pointer-events-none absolute left-1/2 top-1/2"
                >
                    {PLATES.map((image, index) => {
                        const start = (360 / PLATES.length) * index;

                        return (
                            <img
                                key={image}
                                src={image}
                                alt=""
                                draggable={false}
                                style={{
                                    // out along the ring, turned upright again, then its own spin
                                    transform: `rotate(calc(var(--orbit) + ${start}deg)) translateX(var(--ring)) rotate(calc(var(--orbit) * ${PLATE_SPIN - 1} - ${start}deg))`,
                                }}
                                className="absolute -left-[calc(var(--plate)/2)] -top-[calc(var(--plate)/2)] size-[var(--plate)] max-w-none select-none object-contain drop-shadow-[0_0_14px_rgba(60,40,15,0.28)]"
                            />
                        );
                    })}
                </div>

                <div className="relative z-10 flex flex-col items-center text-center">
                    <p className="-rotate-[4deg] font-['Pacifico',cursive] text-[5.6cqw] leading-[1.6] text-[#821E25] md:text-[2.1cqw]">
                        {kicker}
                    </p>

                    <h2 className="mt-[1cqw] flex items-baseline gap-[0.22em] whitespace-nowrap text-[14.5cqw] leading-none md:mt-0 md:text-[10cqw]">
                        <span
                            style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144' }}
                            className="font-['Fraunces',serif] font-black tracking-[-0.03em] text-[#193D30]"
                        >
                            {title}
                        </span>{" "}
                        <span className="font-['Pacifico',cursive] text-[0.92em] text-[#821E25]">
                            {accent}
                        </span>
                    </h2>

                    <a
                        href={buttonHref}
                        className="mt-[5cqw] inline-flex min-h-12 items-center justify-center rounded-full bg-[#193D30] px-8 text-base font-semibold text-[#F5EBDD] transition-colors duration-300 hover:bg-[#821E25] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#193D30] md:mt-[2cqw] md:min-h-[max(48px,4.7cqw)] md:px-[max(28px,2.7cqw)] md:text-[max(15px,1.3cqw)]"
                    >
                        {buttonText}
                    </a>

                    <p className="mt-[4.5cqw] flex items-center gap-3 text-sm font-medium text-[#193D30] md:mt-[1.9cqw] md:text-[max(14px,1.35cqw)]">
                        <span className="h-px w-[5cqw] bg-[#A4863B] md:w-[2.4cqw]" />
                        {note}
                        <span className="h-px w-[5cqw] bg-[#A4863B] md:w-[2.4cqw]" />
                    </p>
                </div>
            </div>
        </section>
    );
}

// Same green as the page behind, so the leaves read as cut-outs in the panel.
function Leaves() {
    const leaf = "absolute overflow-visible fill-[#193D30]";
    return (
        <div aria-hidden="true">
            <svg viewBox="0 0 158 262" className={`${leaf} left-0 top-0 w-[27cqw] md:w-[11.5cqw]`}>
                <path d="M0 0H108C150 66 180 172 154 262 84 232 22 176 0 98Z" />
            </svg>
            <svg viewBox="0 0 236 136" className={`${leaf} right-[8cqw] top-0 w-[34cqw] md:right-[9cqw] md:w-[14.8cqw]`}>
                <path d="M4 0H232C236 76 188 136 118 136 48 136 0 78 4 0Z" />
            </svg>
            <svg viewBox="0 0 142 272" className={`${leaf} bottom-[4cqw] right-0 w-[24cqw] md:bottom-[2.2cqw] md:w-[8.9cqw]`}>
                <path d="M142 0V172C104 222 56 254 12 272-22 158 32 46 142 0Z" />
            </svg>
            <svg viewBox="0 0 116 90" className={`${leaf} bottom-0 left-[46cqw] w-[18cqw] md:left-[49.3cqw] md:w-[7.3cqw]`}>
                <path d="M12 90C28 68 18 52 4 36-6 18 6 2 30 0 84 0 118 40 114 90Z" />
            </svg>
        </div>
    );
}