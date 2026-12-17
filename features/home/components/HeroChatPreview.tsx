"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckCheck, Lock, Send } from "lucide-react";

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface PreviewMessage {
  id: string;
  sender: string;
  initials: string;
  time: string;
  text: string;
  own: boolean;
}

const INITIAL_MESSAGES: PreviewMessage[] = [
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
];

const SIMULATED_REPLIES = [
  {
    sender: "Maya Lin",
    initials: "ML",
    text: "Received instantly! That Realtime broadcast landed without a hitch.",
  },
  {
    sender: "Sam Rivera",
    initials: "SR",
    text: "Seeing it live on my side too—ready whenever you want to invite the team.",
  },
  {
    sender: "Maya Lin",
    initials: "ML",
    text: "Everything in #design-sync is synced and saved cleanly.",
  },
] as const;

function formatCurrentTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

const HeroChatPreview = () => {
  const [messages, setMessages] = useState<PreviewMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState("");
  const [typingSender, setTypingSender] = useState<string | null>(null);

  const feedRef = useRef<HTMLDivElement>(null);
  const replyIndexRef = useRef(0);
  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const feed = feedRef.current;
    if (feed) {
      feed.scrollTo({ top: feed.scrollHeight, behavior: "smooth" });
    }
  }, [messages, typingSender]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) {
        clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;

    const outgoing: PreviewMessage = {
      id: `user-${Date.now()}`,
      sender: "You",
      initials: "YO",
      time: formatCurrentTime(),
      text: trimmed,
      own: true,
    };

    setMessages((prev) => [...prev, outgoing]);
    setDraft("");

    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current);
    }

    const reply = SIMULATED_REPLIES[replyIndexRef.current % SIMULATED_REPLIES.length];
    replyIndexRef.current += 1;
    setTypingSender(reply.sender);

    replyTimerRef.current = setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `sim-${Date.now()}`,
          sender: reply.sender,
          initials: reply.initials,
          time: formatCurrentTime(),
          text: reply.text,
          own: false,
        },
      ]);
      setTypingSender(null);
    }, 900);
  };

  return (
    <div className="relative lg:col-span-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 animate-pulse rounded-3xl bg-primary/10 blur-3xl dark:bg-primary/15"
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
        <div
          ref={feedRef}
          aria-live="polite"
          className="flex h-72 flex-col gap-4 overflow-y-auto p-4 sm:h-80 sm:p-5 scrollbar-thumb-accent"
        >
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex items-end gap-2.5",
                message.own && "flex-row-reverse"
              )}
            >
              {!message.own && (
                <Avatar size="sm" className="mb-0.5">
                  <AvatarFallback className="bg-accent font-medium text-accent-foreground">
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

          {typingSender && (
            <div className="flex items-center gap-2 pt-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1.5">
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground" />
              </span>
              <span>{typingSender.split(" ")[0]} is typing...</span>
            </div>
          )}
        </div>

        {/* Interactive simulated composer */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-border bg-background/60 p-3 sm:px-4"
        >
          <div className="flex items-center gap-2 rounded-xl border border-input bg-card px-2 py-1.5 transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
            <Input
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Message #design-sync..."
              aria-label="Simulate a message in #design-sync"
              maxLength={240}
              className="h-8 border-0 bg-transparent px-1.5 text-sm shadow-none focus-visible:ring-0 dark:bg-transparent"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!draft.trim()}
              aria-label="Send simulated message"
              className="size-8 shrink-0 rounded-lg"
            >
              <Send className="size-3.5" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HeroChatPreview;
