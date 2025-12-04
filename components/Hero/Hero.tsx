"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
    const textRef = useRef<HTMLSpanElement>(null);
    const textRef2 = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        if (!textRef.current || !textRef2.current) return;
        const chars2 = textRef2.current.querySelectorAll(".char2");
        // Initial state: text2 hidden below
        gsap.set(chars2, { y: "100%" });
    }, []);

    const handleMouseEnter = () => {
        if (!textRef.current || !textRef2.current) return;
        const chars1 = textRef.current.querySelectorAll(".char");
        const chars2 = textRef2.current.querySelectorAll(".char2");

        gsap.killTweensOf(chars1);
        gsap.killTweensOf(chars2);

        gsap.to(chars1, {
            y: "-100%",
            duration: 0.4,
            ease: "power2.out",
            stagger: 0.02,
        });
        gsap.to(chars2, {
            y: "0%",
            duration: 0.4,
            ease: "power2.out",
            stagger: 0.02,
        });
    };

    const handleMouseLeave = () => {
        if (!textRef.current || !textRef2.current) return;
        const chars1 = textRef.current.querySelectorAll(".char");
        const chars2 = textRef2.current.querySelectorAll(".char2");

        gsap.killTweensOf(chars1);
        gsap.killTweensOf(chars2);

        gsap.to(chars1, {
            y: "0%",
            duration: 0.4,
            ease: "power2.out",
            stagger: 0.02,
        });
        gsap.to(chars2, {
            y: "100%",
            duration: 0.4,
            ease: "power2.out",
            stagger: 0.02,
        });
    };

    const text = "Full-Stack Software Engineer";

    return (
        <div className=" mx-auto text-center space-y-10  flex flex-col items-center justify-center h-screen">
            <p
                className="relative inline-block text-2xl md:text-5xl font-bold text-white tracking-wider cursor-default overflow-hidden leading-tight"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                {/* Layer 1: Initial Text (White) */}
                <span ref={textRef} className="block">
                    {text.split("").map((c, i) => (
                        <span key={i} className="char inline-block">
                            {c === " " ? "\u00A0" : c}
                        </span>
                    ))}
                </span>

                {/* Layer 2: Hover Text (Green) */}
                <span ref={textRef2} className="absolute inset-0 block pointer-events-none">
                    {text.split("").map((c, i) => (
                        <span key={i} className="char2 inline-block text-[#D3FD50]">
                            {c === " " ? "\u00A0" : c}
                        </span>
                    ))}
                </span>
            </p>

            <div className="space-y-4 text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
                <p>
                    Specialized in fast, scalable{" "}
                    <span className="text-cyan-400 font-medium">web applications</span> using{" "}
                    <span className="text-green-400 font-medium">Next.js & React</span>.
                </p>
                <p>
                    Building reliable{" "}
                    <span className="text-purple-400 font-medium">backend systems</span> with{" "}
                    <span className="text-cyan-400 font-medium">NestJS & Prisma</span>.
                </p>



                <div className="flex flex-wrap justify-center gap-3 pt-8">
                    {[
                        "Next.js",
                        "React",
                        "TypeScript",
                        "Node.js",
                        "NestJS",
                        "Prisma",
                        "MongoDB",
                        "PostgreSQL",
                        "TailwindCSS",
                    ].map((item, i) => (
                        <span
                            key={i}
                            className="px-5 py-2 text-sm font-medium bg-white/5 border border-white/10 rounded-full hover:bg-purple-500/10 transition-colors duration-300"
                        >
                            {item}
                        </span>
                    )
                    )}
                </div>
            </div>
        </div>
    );
}
