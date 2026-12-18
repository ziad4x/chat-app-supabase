"use client";
import React from "react";
import { CheckCircle2, Moon, Sun } from "lucide-react";

import {
    Avatar,
    AvatarBadge,
    AvatarFallback,
    AvatarGroup,
} from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface ChannelItem {
    readonly id: string;
    readonly name: string;
    readonly active?: boolean;
    readonly unreadCount?: number;
}

interface ActiveMember {
    readonly initials: string;
    readonly avatarClass: string;
}

interface ThemePreview {
    readonly id: "light" | "dark";
    readonly label: string;
    readonly icon: typeof Sun;
    readonly surfaceClass: string;
    readonly incoming: string;
    readonly outgoing: string;
}

const PREVIEW_CHANNELS: readonly ChannelItem[] = [
    { id: "general", name: "general" },
    { id: "design-sync", name: "design-sync", active: true, unreadCount: 3 },
    { id: "launches", name: "launches" },
];

const ACTIVE_MEMBERS: readonly ActiveMember[] = [
    { initials: "ML", avatarClass: "bg-accent text-accent-foreground" },
    { initials: "JW", avatarClass: "bg-secondary text-secondary-foreground" },
    { initials: "AK", avatarClass: "bg-primary text-primary-foreground" },
];

const SECURITY_GUARANTEES: readonly string[] = [
    "Authenticated room access",
    "Owner-only profile updates",
    "Verified session tokens",
];

const THEME_PREVIEWS: readonly ThemePreview[] = [
    {
        id: "light",
        label: "Warm Linen",
        icon: Sun,
        surfaceClass: "light bg-card shadow-2xs",
        incoming: "Morning standup notes?",
        outgoing: "Pinned in #design-sync.",
    },
    {
        id: "dark",
        label: "Deep Charcoal",
        icon: Moon,
        surfaceClass: "dark bg-background",
        incoming: "Late deploy wrapped up.",
        outgoing: "Great work—rest well.",
    },
];

interface FeatureCardProps {
    readonly title: string;
    readonly description: string;
    readonly className?: string;
    readonly children: React.ReactNode;
}

function FeatureCard({
    title,
    description,
    className,
    children,
}: FeatureCardProps) {
    return (
        <article
            className={cn(
                "flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 text-start sm:p-7",
                className
            )}
        >
            <div className="space-y-2">
                <h3 className="font-heading text-xl leading-snug tracking-tight text-foreground sm:text-2xl">
                    {title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                    {description}
                </p>
            </div>
            {children}
        </article>
    );
}

const Features = () => {
    return (
        <section
            id="features"
            aria-labelledby="features-heading"
            className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
        >
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-10 sm:gap-12">
                <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-2xs backdrop-blur-xs">
                        <span
                            className="size-2 rounded-full bg-success"
                            aria-hidden="true"
                        />
                        <span>Built for real-time flow</span>
                    </div>

                    <h2
                        id="features-heading"
                        className="font-heading text-3xl leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                    >
                        Thoughtful tools for{" "}
                        <span className="text-primary">calmer</span> conversations.
                    </h2>

                    <p className="max-w-5xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                        Every feature is tuned to keep your team synchronized without
                        notification fatigue or visual clutter.
                    </p>
                </div>

                <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-12">
                    <FeatureCard
                        title="Sub-second Realtime Channels"
                        description="Messages sync across every connected browser via Supabase Realtime broadcasts—no manual refreshes, no stale threads."
                        className="lg:col-span-7"
                    >
                        <div className="mt-auto grid grid-cols-1 gap-4 rounded-xl border border-border/70 bg-background p-4 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-0">
                            <ul className="flex flex-col justify-center gap-1.5 sm:border-r sm:border-border/80 sm:pr-4">
                                {PREVIEW_CHANNELS.map((channel) => (
                                    <li
                                        key={channel.id}
                                        className={cn(
                                            "flex items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                                            channel.active
                                                ? "bg-card text-foreground shadow-2xs ring-1 ring-border/70"
                                                : "text-muted-foreground"
                                        )}
                                    >
                                        <span className="truncate">#{channel.name}</span>
                                        {channel.unreadCount !== undefined && (
                                            <span
                                                className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground"
                                                aria-label={`${channel.unreadCount} unread messages`}
                                            >
                                                {channel.unreadCount}
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-col justify-center gap-2.5 sm:pl-4">
                                <p className="max-w-[88%] rounded-2xl rounded-bl-sm bg-secondary px-3.5 py-2 text-xs leading-relaxed text-secondary-foreground">
                                    Pushed the Supabase migration for channel reads.
                                </p>
                                <p className="max-w-[88%] self-end rounded-2xl rounded-br-sm bg-primary px-3.5 py-2 text-xs leading-relaxed text-primary-foreground">
                                    Received it live—latency is under 40ms.
                                </p>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Live Presence & Typing Signals"
                        description="Know who is in the room and actively replying with subtle, non-intrusive presence indicators."
                        className="lg:col-span-5"
                    >
                        <div className="mt-auto flex flex-col justify-center gap-4 rounded-xl border border-border/70 bg-background p-4 sm:p-5">
                            <div className="flex items-center justify-between gap-3">
                                <AvatarGroup className="-space-x-2.5">
                                    {ACTIVE_MEMBERS.map((member) => (
                                        <Avatar
                                            key={member.initials}
                                            size="lg"
                                            className="ring-background"
                                        >
                                            <AvatarFallback
                                                className={cn(
                                                    "text-xs font-semibold",
                                                    member.avatarClass
                                                )}
                                            >
                                                {member.initials}
                                            </AvatarFallback>
                                            <AvatarBadge className="bg-success ring-background" />
                                        </Avatar>
                                    ))}
                                </AvatarGroup>
                                <span className="text-xs text-muted-foreground">
                                    {ACTIVE_MEMBERS.length} active now
                                </span>
                            </div>

                            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border/70 bg-card px-3 py-1.5 text-xs font-medium text-foreground">
                                <span
                                    className="inline-flex items-center gap-1"
                                    aria-hidden="true"
                                >
                                    <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.3s] motion-reduce:animate-none" />
                                    <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.15s] motion-reduce:animate-none" />
                                    <span className="size-1.5 animate-bounce rounded-full bg-primary motion-reduce:animate-none" />
                                </span>
                                <span>Maya is typing...</span>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Private by Default with Row-Level Security"
                        description="Supabase Auth and Postgres RLS policies enforce room membership and profile ownership directly at the database layer."
                        className="lg:col-span-5"
                    >
                        <div className="mt-auto rounded-xl border border-border/70 bg-background p-3.5 sm:p-4">
                            <ul className="flex flex-col gap-2">
                                {SECURITY_GUARANTEES.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-center gap-2.5 rounded-lg border border-border/70 bg-card px-3 py-2 text-xs font-medium text-foreground"
                                    >
                                        <CheckCircle2
                                            className="size-4 shrink-0 text-success"
                                            aria-hidden="true"
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Editorial Light & Dark Modes"
                        description="Switch effortlessly between warm editorial linen during daylight and deep organic charcoal at night—balanced for comfortable reading."
                        className="lg:col-span-7"
                    >
                        <div className="mt-auto grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {THEME_PREVIEWS.map((preview) => {
                                const Icon = preview.icon;
                                return (
                                    <div
                                        key={preview.id}
                                        className={cn(
                                            "flex flex-col gap-3 rounded-xl border border-border p-4",
                                            preview.surfaceClass
                                        )}
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs font-medium text-foreground">
                                                {preview.label}
                                            </span>
                                            <Icon
                                                className="size-3.5 shrink-0 text-primary"
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-secondary px-3 py-1.5 text-xs text-secondary-foreground">
                                                {preview.incoming}
                                            </p>
                                            <p className="w-fit max-w-[90%] self-end rounded-2xl rounded-br-sm bg-primary px-3 py-1.5 text-xs text-primary-foreground">
                                                {preview.outgoing}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </section>
    );
};

export default Features;