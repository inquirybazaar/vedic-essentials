
'use client';

import { useEffect, useRef } from 'react';

export default function VideoHero() {
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;

        if (video) {
            video.playbackRate = 1.6; // 2x speed
            video.play().catch(() => { });
        }
    }, []);

    return (
        <section className="w-full h-screen overflow-hidden">
            <video
                ref={videoRef}
                className="w-full h-full object-cover"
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
        </section>
    );
}
