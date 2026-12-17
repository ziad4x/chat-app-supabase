import React from "react";
import Link from "next/link";
import {
    ArrowRight,
    CheckCheck,
    Lock,
    Send,
    ShieldCheck,
    Sparkles,
    Zap,
} from "lucide-react";

import {
    Avatar,
    AvatarBadge,
    AvatarFallback,
    AvatarGroup,
} from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const HERO_HIGHLIGHTS = [
    {
        icon: Zap,
        label: "Instant Realtime",
        detail: "Live messages & typing signals",
    },
    {
        icon: ShieldCheck,
        label: "Supabase RLS",
        detail: "Row-level access built in",
    },
    {
        icon: Sparkles,
        label: "Calm Workspace",
        detail: "Editorial clarity, light or dark",
    },
] as const;

const PREVIEW_MESSAGES = [
    {
        id: "1",
        sender: "Maya Lin",
        initials: "ML",
        time: "10:41 AM",
        text: "Just shipped the new room layout—how does presence sync look on your end?",
        own: false,
    },
    {
        id: "2",
        sender: "You",
        initials: "YO",
        time: "10:42 AM",
        text: "Instant on my screen. Typing indicators and scroll anchoring feel super smooth.",
        own: true,
    },
    {
        id: "3",
        sender: "Sam Rivera",
        initials: "SR",
        time: "10:42 AM",
        text: "Love how calm and readable threads feel compared to noisy chat apps.",
        own: false,
    },
] as const;

const Hero = () => {
    return (
        <section
            aria-labelledby="hero-heading"
            className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
        >
            <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
                {/* Left column: headline, copy, CTAs, and highlights */}
                <div className="flex flex-col items-start gap-6 lg:col-span-6">
                    <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-2xs backdrop-blur-xs">
                        <span className="size-2 rounded-full bg-success" aria-hidden="true" />
                        <span>Real-time chat</span>
                    </div>

                    <div className="space-y-4">
                        <h1
                            id="hero-heading"
                            className="font-heading text-4xl leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
                        >
                            Conversations that feel{" "}
                            <span className="text-primary">alive</span>, without the noise.
                        </h1>
                        <p className="max-w-7xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                            Parlo is a thoughtfully crafted messaging space for teams and
                            friends—combining sub-second Supabase Realtime sync, live presence,
                            and distraction-free rooms.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                        <Link
                            href="/sign-up"
                            prefetch={false}
                            className={cn(
                                buttonVariants({ variant: "default", size: "lg" }),
                                "h-11 gap-2 px-6 text-sm shadow-xs"
                            )}
                        >
                            <span>Start chatting</span>
                            <ArrowRight className="size-4" />
                        </Link>
                        <Link
                            href="/login"
                            prefetch={false}
                            className={cn(
                                buttonVariants({ variant: "outline", size: "lg" }),
                                "h-11 bg-card/80 px-6 text-sm"
                            )}
                        >
                            Sign in
                        </Link>
                    </div>

                    <div className="grid w-full grid-cols-1 gap-4 border-t border-border/80 pt-6 sm:grid-cols-3">
                        {HERO_HIGHLIGHTS.map(({ icon: Icon, label, detail }) => (
                            <div key={label} className="flex items-start gap-2.5">
                                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                                    <Icon className="size-4" />
                                </span>
                                <div className="min-w-0">
                                    <p className="text-sm font-semibold text-foreground">
                                        {label}
                                    </p>
                                    <p className="text-xs leading-snug text-muted-foreground">
                                        {detail}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right column: live chat room preview */}
                <div className="relative lg:col-span-6">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-4 rounded-3xl bg-primary/10 blur-3xl dark:bg-primary/15 animate-pulse"
                    />

                    <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                        {/* Chat window header */}
                        <div className="flex items-center justify-between gap-3 border-b border-border bg-secondary/40 px-4 py-3.5 sm:px-5">
                            <div className="flex items-center gap-3">
                                <div className="flex size-9 items-center justify-center rounded-xl bg-accent font-heading text-lg text-accent-foreground">
                                    #
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-semibold text-foreground">
                                            design-sync
                                        </span>
                                        <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[11px] font-medium text-success">
                                            <span
                                                className="size-1.5 rounded-full bg-success"
                                                aria-hidden="true"
                                            />
                                            3 online
                                        </span>
                                    </div>
                                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <Lock className="size-3" />
                                        <span>Private workspace channel</span>
                                    </p>
                                </div>
                            </div>

                            <AvatarGroup className="gap-1">
                                <Avatar size="sm">
                                    <AvatarFallback className="bg-accent text-accent-foreground">
                                        ML
                                    </AvatarFallback>
                                    <AvatarBadge className="bg-success" />
                                </Avatar>
                                <Avatar size="sm">
                                    <AvatarFallback className="bg-secondary text-secondary-foreground">
                                        SR
                                    </AvatarFallback>
                                    <AvatarBadge className="bg-success" />
                                </Avatar>
                                <Avatar size="sm">
                                    <AvatarFallback className="bg-primary text-primary-foreground">
                                        YO
                                    </AvatarFallback>
                                </Avatar>
                            </AvatarGroup>
                        </div>

                        {/* Messages list */}
                        <div className="flex flex-col gap-4 p-4 sm:p-5">
                            {PREVIEW_MESSAGES.map((message) => (
                                <div
                                    key={message.id}
                                    className={cn(
                                        "flex items-end gap-2.5",
                                        message.own && "flex-row-reverse"
                                    )}
                                >
                                    {!message.own && (
                                        <Avatar size="sm" className="mb-0.5">
                                            <AvatarFallback className="bg-accent text-accent-foreground font-medium">
                                                {message.initials}
                                            </AvatarFallback>
                                        </Avatar>
                                    )}

                                    <div
                                        className={cn(
                                            "flex max-w-[82%] flex-col gap-1",
                                            message.own ? "items-end" : "items-start"
                                        )}
                                    >
                                        {!message.own && (
                                            <div className="flex items-center gap-2 px-1">
                                                <span className="text-xs font-medium text-foreground">
                                                    {message.sender}
                                                </span>
                                                <span className="text-[11px] text-muted-foreground">
                                                    {message.time}
                                                </span>
                                            </div>
                                        )}

                                        <div
                                            className={cn(
                                                "rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                                                message.own
                                                    ? "rounded-br-sm bg-primary text-primary-foreground"
                                                    : "rounded-bl-sm bg-secondary text-secondary-foreground"
                                            )}
                                        >
                                            {message.text}
                                        </div>

                                        {message.own && (
                                            <div className="flex items-center gap-1 px-1 text-[11px] text-muted-foreground">
                                                <span>{message.time}</span>
                                                <CheckCheck className="size-3.5 text-primary" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}

                            {/* Typing indicator */}
                            <div className="flex items-center gap-2 pt-1 text-xs text-muted-foreground">
                                <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1.5">
                                    <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
                                    <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
                                    <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground" />
                                </span>
                                <span>Maya is typing...</span>
                            </div>
                        </div>

                        {/* Composer preview */}
                        <div className="border-t border-border bg-background/60 p-3 sm:px-4">
                            <div className="flex items-center justify-between gap-2 rounded-xl border border-input bg-card px-3 py-2">
                                <span className="truncate text-sm text-muted-foreground">
                                    Message #design-sync...
                                </span>
                                <span
                                    aria-hidden="true"
                                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"
                                >
                                    <Send className="size-3.5" />
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
