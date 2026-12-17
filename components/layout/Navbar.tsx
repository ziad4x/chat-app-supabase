"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/#features" },
    { label: "About", href: "/#about" },
] as const;

function ParloLogoMark() {
    return (
        <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs transition-transform duration-200 group-hover:scale-105"
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                className="size-5"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M5 6.75C5 5.23122 6.23122 4 7.75 4H16.25C17.7688 4 19 5.23122 19 6.75V13.25C19 14.7688 17.7688 16 16.25 16H10.5L6.5 19.25V16H7.75C6.23122 16 5 14.7688 5 13.25V6.75Z"
                    stroke="currentColor"
                    strokeWidth="1.85"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <circle cx="9.25" cy="10" r="1.15" fill="currentColor" />
                <circle cx="12" cy="10" r="1.15" fill="currentColor" />
                <circle cx="14.75" cy="10" r="1.15" fill="currentColor" />
            </svg>
        </span>
    );
}

function DesktopNavLinks() {
    const pathname = usePathname();

    return (
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex ">
            {NAV_LINKS.map((item) => {
                const isActive = item.href === "/" ? pathname === "/" : pathname === item.href;

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        aria-label={item.label}
                        className={cn(
                            "relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                            "after:absolute after:bottom-1 after:left-1/2 after:h-0.5",
                            "after:-translate-x-1/2 after:rounded-full after:bg-primary",
                            "after:transition-all after:duration-300 after:ease-out",
                            isActive
                                ? "bg-accent text-accent-foreground after:w-1/2"
                                : "text-muted-foreground hover:bg-muted/70 hover:text-foreground after:w-0 hover:after:w-1/2"
                        )}
                    >
                        {item.label}
                        {/* {isActive && <span className="absolute bottom-1 left-0 right-0 h-0.5 w-full bg-primary"></span>}
                        {!isActive && <span className="absolute bottom-1 left-0 right-0 h-0.5 w-0 duration-200 transition-all group-hover:w-full group-hover:bg-primary"></span>} */}
                    </Link>
                );
            })}
        </nav>
    );
}

function NavLinksFallback() {
    return (
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}

                    className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground"
                >
                    {item.label}
                </Link>
            ))}
        </nav>
    );
}

function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();

    return (
        <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Toggle color theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="rounded-lg text-muted-foreground hover:text-foreground"
        >
            <Sun className="hidden size-4 dark:block" />
            <Moon className="block size-4 dark:hidden" />
        </Button>
    );
}

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 8);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <header
            className={cn(
                "sticky top-0 z-50 w-full border-b transition-all duration-300",
                isScrolled
                    ? "border-border/80 bg-background/85 shadow-xs backdrop-blur-lg"
                    : " bg-background/80 backdrop-blur-sm border-b border-primary"
            )}
        >
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                <Link
                    href="/"
                    className="group flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <ParloLogoMark />
                    <span className="font-heading text-2xl leading-none tracking-tight text-foreground">
                        Parlo
                    </span>
                </Link>

                <Suspense fallback={<NavLinksFallback />}>
                    <DesktopNavLinks />
                </Suspense>

                <div className="flex items-center gap-2">
                    <ThemeToggle />

                    <div className="hidden items-center gap-2 md:flex">
                        <Link
                            href="/login"
                            prefetch={false}
                            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
                        >
                            Sign in
                        </Link>
                        <Link
                            href="/sign-up"
                            prefetch={false}
                            className={cn(buttonVariants({ variant: "default", size: "sm" }), "px-3.5")}
                        >
                            Get started
                        </Link>
                    </div>

                    <div className="md:hidden">
                        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                            <SheetTrigger
                                render={
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        aria-label="Open navigation menu"
                                    />
                                }
                            >
                                <Menu className="size-5" />
                            </SheetTrigger>

                            <SheetContent side="right" className="flex flex-col justify-between p-6">
                                <div className="flex flex-col gap-6">
                                    <SheetHeader className="p-0 text-left">
                                        <div className="flex items-center gap-2.5">
                                            <ParloLogoMark />
                                            <SheetTitle className="font-heading text-2xl leading-none tracking-tight">
                                                Parlo
                                            </SheetTitle>
                                        </div>
                                        <SheetDescription className="pt-1">
                                            Real-time conversations, thoughtfully designed.
                                        </SheetDescription>
                                    </SheetHeader>

                                    <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                                        {NAV_LINKS.map((item) => (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={() => setMobileOpen(false)}
                                                className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                                            >
                                                {item.label}
                                            </Link>
                                        ))}
                                    </nav>
                                </div>

                                <div className="flex flex-col gap-2 border-t border-border pt-4">
                                    <Link
                                        href="/login"
                                        prefetch={false}
                                        onClick={() => setMobileOpen(false)}
                                        className={cn(
                                            buttonVariants({ variant: "outline", size: "lg" }),
                                            "w-full justify-center"
                                        )}
                                    >
                                        Sign in
                                    </Link>
                                    <Link
                                        href="/sign-up"
                                        prefetch={false}
                                        onClick={() => setMobileOpen(false)}
                                        className={cn(
                                            buttonVariants({ variant: "default", size: "lg" }),
                                            "w-full justify-center"
                                        )}
                                    >
                                        Get started
                                    </Link>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
