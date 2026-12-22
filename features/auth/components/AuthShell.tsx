"use client";

import React from "react";
import { useMouseGlow } from "@/hooks/useMouseGlowe";

// Desaturated monochrome film grain (eliminates RGB noise speckles from feTurbulence)
const GRAIN_SVG =
    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

// Left luminous spotlight curtain
const LEFT_CURTAIN_LIGHT = `
    radial-gradient(
        ellipse 42% 86% at -4% 2%,
        var(--primary) 0%,
        color-mix(in oklab, var(--primary) 86%, transparent) 22%,
        color-mix(in oklab, var(--accent-foreground) 44%, transparent) 48%,
        transparent 76%
    ),
    radial-gradient(
        ellipse 30% 66% at 2% 44%,
        color-mix(in oklab, var(--primary) 54%, transparent) 0%,
        color-mix(in oklab, var(--accent-foreground) 18%, transparent) 46%,
        transparent 74%
    )
`;

const LEFT_CURTAIN_DARK = `
    radial-gradient(
        ellipse 44% 88% at -4% 2%,
        var(--accent-foreground) 0%,
        var(--primary) 20%,
        color-mix(in oklab, var(--primary) 62%, var(--accent)) 42%,
        color-mix(in oklab, var(--accent) 52%, transparent) 60%,
        transparent 78%
    ),
    radial-gradient(
        ellipse 32% 66% at 1% 46%,
        color-mix(in oklab, var(--primary) 58%, transparent) 0%,
        color-mix(in oklab, var(--accent) 32%, transparent) 48%,
        transparent 74%
    )
`;

// Right wider spotlight curtain curving down the right edge
const RIGHT_CURTAIN_LIGHT = `
    radial-gradient(
        ellipse 54% 94% at 102% 0%,
        var(--primary) 0%,
        color-mix(in oklab, var(--primary) 84%, transparent) 24%,
        color-mix(in oklab, var(--accent-foreground) 40%, transparent) 52%,
        transparent 78%
    ),
    radial-gradient(
        ellipse 32% 76% at 102% 50%,
        color-mix(in oklab, var(--primary) 64%, transparent) 0%,
        color-mix(in oklab, var(--accent-foreground) 24%, transparent) 44%,
        transparent 74%
    )
`;

const RIGHT_CURTAIN_DARK = `
    radial-gradient(
        ellipse 56% 96% at 102% 0%,
        var(--accent-foreground) 0%,
        var(--primary) 22%,
        color-mix(in oklab, var(--primary) 58%, var(--accent)) 44%,
        color-mix(in oklab, var(--accent) 50%, transparent) 62%,
        transparent 80%
    ),
    radial-gradient(
        ellipse 34% 78% at 102% 52%,
        color-mix(in oklab, var(--primary) 54%, transparent) 0%,
        color-mix(in oklab, var(--accent) 30%, transparent) 46%,
        transparent 74%
    )
`;

// Hot top-rim specular hotspots mimicking overhead stage lighting
const TOP_HOTSPOTS_LIGHT = `
    radial-gradient(
        ellipse 28% 36% at 6% -6%,
        color-mix(in oklab, var(--accent) 72%, var(--primary-foreground)) 0%,
        color-mix(in oklab, var(--primary) 30%, transparent) 42%,
        transparent 72%
    ),
    radial-gradient(
        ellipse 32% 38% at 92% -6%,
        color-mix(in oklab, var(--accent) 72%, var(--primary-foreground)) 0%,
        color-mix(in oklab, var(--primary) 30%, transparent) 42%,
        transparent 72%
    )
`;

const TOP_HOTSPOTS_DARK = `
    radial-gradient(
        ellipse 26% 34% at 6% -4%,
        color-mix(in oklab, var(--accent-foreground) 72%, white) 0%,
        color-mix(in oklab, var(--primary) 42%, transparent) 40%,
        transparent 72%
    ),
    radial-gradient(
        ellipse 30% 36% at 92% -4%,
        color-mix(in oklab, var(--accent-foreground) 75%, white) 0%,
        color-mix(in oklab, var(--primary) 42%, transparent) 40%,
        transparent 72%
    )
`;

// Soft, organic off-center vertical valley + curved bottom theatre vignette
const VALLEY_AND_VIGNETTE_LIGHT = `
    radial-gradient(
        ellipse 26% 85% at 40% 38%,
        color-mix(in oklab, var(--background) 82%, transparent) 0%,
        color-mix(in oklab, var(--background) 42%, transparent) 52%,
        transparent 86%
    ),
    linear-gradient(
        to bottom,
        transparent 58%,
        color-mix(in oklab, var(--background) 70%, transparent) 84%,
        color-mix(in oklab, var(--background) 96%, transparent) 100%
    )
`;

const VALLEY_AND_VIGNETTE_DARK = `
    radial-gradient(
        ellipse 28% 88% at 40% 36%,
        color-mix(in oklab, var(--background) 92%, transparent) 0%,
        color-mix(in oklab, var(--background) 55%, transparent) 48%,
        transparent 84%
    ),
    radial-gradient(
        ellipse 82% 52% at 50% 106%,
        color-mix(in oklab, black 82%, transparent) 0%,
        color-mix(in oklab, black 42%, transparent) 52%,
        transparent 84%
    )
`;

const CURSOR_GLOW_GRADIENT = `
    radial-gradient(
        circle at center,
        color-mix(in oklab, var(--accent-foreground) 26%, transparent) 0%,
        color-mix(in oklab, var(--primary) 18%, transparent) 38%,
        transparent 72%
    )
`;

const AuthShell = ({ children }: { children: React.ReactNode }) => {
    const containerRef = useMouseGlow();

    return (
        <div
            ref={containerRef}
            className="relative isolate flex flex-1 min-h-[calc(100svh-4rem)] w-full items-center justify-center overflow-hidden bg-background px-4 py-12 dark:bg-[color-mix(in_oklab,var(--background)_75%,black)]"
        >
            {/* Left dramatic glow curtain */}
            <div
                aria-hidden="true"
                className="animate-auth-curtain-left pointer-events-none absolute -inset-x-[8%] -inset-y-[6%] will-change-transform dark:hidden"
                style={{ backgroundImage: LEFT_CURTAIN_LIGHT }}
            />
            <div
                aria-hidden="true"
                className="animate-auth-curtain-left pointer-events-none absolute -inset-x-[8%] -inset-y-[6%] hidden will-change-transform dark:block"
                style={{ backgroundImage: LEFT_CURTAIN_DARK }}
            />

            {/* Right wider glow curtain */}
            <div
                aria-hidden="true"
                className="animate-auth-curtain-right pointer-events-none absolute -inset-x-[8%] -inset-y-[6%] will-change-transform dark:hidden"
                style={{ backgroundImage: RIGHT_CURTAIN_LIGHT }}
            />
            <div
                aria-hidden="true"
                className="animate-auth-curtain-right pointer-events-none absolute -inset-x-[8%] -inset-y-[6%] hidden will-change-transform dark:block"
                style={{ backgroundImage: RIGHT_CURTAIN_DARK }}
            />

            {/* Top-rim specular hotspots for authentic volumetric glow */}
            <div
                aria-hidden="true"
                className="animate-auth-rim-pulse pointer-events-none absolute inset-0 opacity-60 will-change-transform dark:hidden"
                style={{ backgroundImage: TOP_HOTSPOTS_LIGHT }}
            />
            <div
                aria-hidden="true"
                className="animate-auth-rim-pulse pointer-events-none absolute inset-0 hidden will-change-transform dark:block"
                style={{ backgroundImage: TOP_HOTSPOTS_DARK }}
            />

            {/* Soft off-center valley & curved bottom shadow vignette */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 dark:hidden"
                style={{ backgroundImage: VALLEY_AND_VIGNETTE_LIGHT }}
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden dark:block"
                style={{ backgroundImage: VALLEY_AND_VIGNETTE_DARK }}
            />

            {/* Top edge hairline catching the glowing curtains */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-primary/65 via-transparent to-primary/65 dark:from-accent-foreground/55 dark:to-accent-foreground/55"
            />

            {/* Interactive cursor spotlight using blend mode to illuminate the grain & curtains */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-68 -left-68 size-136 rounded-full mix-blend-soft-light will-change-transform transition-opacity duration-500 ease-out motion-reduce:hidden dark:mix-blend-screen"
                style={{
                    backgroundImage: CURSOR_GLOW_GRADIENT,
                    opacity: "var(--mouse-active, 0)",
                    transform:
                        "translate3d(var(--mouse-x, 0px), var(--mouse-y, 0px), 0)",
                }}
            />

            {/* Fine monochrome film grain overlay */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-18 mix-blend-multiply dark:opacity-26 dark:mix-blend-overlay"
                style={{
                    backgroundImage: GRAIN_SVG,
                    backgroundRepeat: "repeat",
                    backgroundSize: "180px 180px",
                }}
            />

            <div className="relative z-10 flex w-full items-center justify-center">
                {children}
            </div>
        </div>
    );
};

export default AuthShell;
