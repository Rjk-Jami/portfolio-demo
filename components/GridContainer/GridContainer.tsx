"use client";
import { useState, useEffect } from "react";

export default function GridContainer() {
    const [windowsWidth, setWindowsWidth] = useState(0);

    useEffect(() => {
        setWindowsWidth(window.innerWidth);
    }, []);

    const getBlocks = () => {
        const blockSize = windowsWidth * 0.05;
        const nbOfBlocks = Math.ceil(window.innerHeight / blockSize);
        return [...Array(nbOfBlocks).keys()].map((_, index) => (
            <div
                onMouseEnter={(e) => {
                    colorize(e.target);
                }}
                key={index}
                className="w-full h-[5vw]"
            ></div>
        ));
    };

    const colorize = (el: any) => {
        el.style.backgroundColor = "black";
        setTimeout(() => {
            el.style.backgroundColor = "transparent";
        }, 300);
    };

    return (
        <div className="h-screen flex items-center justify-center">
            <div className="w-[80%] h-[80vh] mx-auto">
                <div className="flex items-center justify-center bg-white mx-auto relative w-full h-full">
                    {/* Body Text */}
                    <div className="text-6xl text-center font-bold w-full relative z-[1] pointer-events-none uppercase mix-blend-difference text-white">
                        <p>Everything should be made as simple as possible, but not simpler</p>
                    </div>

                    {/* Grid */}
                    <div className="flex h-full w-full overflow-hidden absolute top-0 left-0">
                        {windowsWidth > 0 &&
                            [...Array(20).keys()].map((_, index) => (
                                <div key={index} className="w-[5vw]">
                                    {getBlocks()}
                                </div>
                            ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
