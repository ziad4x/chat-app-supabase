"use client"
import { useEffect, useRef } from "react"

export const useMouseGlow = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = containerRef.current;
        if (!element) return;

        let rafId: number | null = null;
        let nextX = 0;
        let nextY = 0;

        const commitPosition = () => {
            rafId = null;
            element.style.setProperty("--mouse-x", `${nextX}px`);
            element.style.setProperty("--mouse-y", `${nextY}px`);
            element.style.setProperty("--mouse-active", "1");
        };

        const handlePointerMove = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            const rect = element.getBoundingClientRect();
            nextX = e.clientX - rect.left;
            nextY = e.clientY - rect.top;

            if (rafId === null) {
                rafId = window.requestAnimationFrame(commitPosition);
            }
        };

        const handlePointerLeave = () => {
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
                rafId = null;
            }
            element.style.setProperty("--mouse-active", "0");
        };

        element.addEventListener("pointermove", handlePointerMove, { passive: true });
        element.addEventListener("pointerleave", handlePointerLeave);

        return () => {
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
            }
            element.removeEventListener("pointermove", handlePointerMove);
            element.removeEventListener("pointerleave", handlePointerLeave);
        };
    }, []);

    return containerRef;
};
