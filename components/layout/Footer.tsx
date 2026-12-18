"use cache"
import { cacheLife } from "next/cache";

import Link from "next/link";

import { ParloLogoMark } from "@/components/layout/ParloLogoMark";

interface FooterLink {
    readonly label: string;
    readonly href: string;
    readonly prefetch?: false;
}

interface FooterGroup {
    readonly title: string;
    readonly links: readonly FooterLink[];
}

const FOOTER_GROUPS: readonly FooterGroup[] = [
    {
        title: "Product",
        links: [
            { label: "Home", href: "/" },
            { label: "Features", href: "/#features" },
            { label: "About", href: "/#about" },
        ],
    },
    {
        title: "Capabilities",
        links: [
            { label: "Realtime channels", href: "/#features" },
            { label: "Live presence", href: "/#features" },
            { label: "Row-level security", href: "/#features" },
        ],
    },
    {
        title: "Account",
        links: [
            { label: "Sign in", href: "/login", prefetch: false },
            { label: "Create account", href: "/sign-up", prefetch: false },
        ],
    },
];

const Footer = async () => {
    cacheLife("max");
    const currentYear = new Date().getFullYear();

    return (
        <footer className="mt-auto border-t border-border bg-card/50">
            <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
                    <div className="flex flex-col items-start gap-4 md:col-span-5">
                        <Link
                            href="/"
                            className="group flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            <ParloLogoMark />
                            <span className="font-heading text-2xl leading-none tracking-tight text-foreground">
                                Parlo
                            </span>
                        </Link>

                        <p className="max-w-5xl text-sm leading-relaxed text-muted-foreground">
                            Thoughtful, real-time conversations for teams and
                            friends—powered by Supabase Realtime and row-level
                            security.
                        </p>

                        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground">
                            <span
                                className="size-2 rounded-full bg-success"
                                aria-hidden="true"
                            />
                            <span>Powered by Supabase Realtime</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
                        {FOOTER_GROUPS.map((group) => (
                            <nav
                                key={group.title}
                                aria-label={`${group.title} links`}
                                className="flex flex-col gap-3"
                            >
                                <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-foreground">
                                    {group.title}
                                </h2>
                                <ul className="flex flex-col gap-2.5">
                                    {group.links.map((link) => (
                                        <li key={link.label}>
                                            <Link
                                                href={link.href}
                                                prefetch={link.prefetch}
                                                className="rounded-sm text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col items-start justify-between gap-3 border-t border-border/80 pt-6 sm:flex-row sm:items-center">
                    <p className="text-xs text-muted-foreground">
                        &copy; {currentYear} Parlo. All rights reserved.
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Calm real-time messaging, light or dark.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
