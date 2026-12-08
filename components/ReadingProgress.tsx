"use client";

import {useEffect, useState} from "react";

export default function ReadingProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const updateScroll = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            if (docHeight > 0) {
                setProgress((scrollTop / docHeight) * 100);
            }
        };

        window.addEventListener("scroll", updateScroll);
        return () => window.removeEventListener("scroll", updateScroll);
    }, []);

    return (
        <div className="fixed top-0 left-0 z-50 h-1 w-full bg-transparent">
            <div className="h-full bg-[#7CB342] transition-all duration-150" style={{width: `${progress}%`}} />
        </div>
    );
}
