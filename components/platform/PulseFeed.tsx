import Image from "next/image";
import { Heart, MessageCircle } from "lucide-react";
import { displayFont } from "@/app/fonts";

import PostComposer from "./PostComposer";

// Possible avatar color variations.
type AvatarTone = "violet" | "sage" | "amber";

// Structure of a feed post.
type FeedPost = {
    id: string;

    author: {
        name: string;
        username: string;
        initials: string;
        avatarTone: AvatarTone;
    };

    timestamp: string;
    topic: string;
    content: string;

    image?: {
        src: string;
        alt: string;
    };

    reactions: number;
    replies: number;
};

// Consistent avatar styling
const avatarStyles: Record<AvatarTone, string> = {
    violet: "border-accent/25 bg-accent/15 text-accent",
    sage: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    amber: "border-amber-400/20 bg-amber-400/10 text-amber-300",
};

// Static mock feed data.
const mockPosts: FeedPost[] = [
    {
        id: "fragment-001",

        author: {
            name: "Mira Chen",
            username: "mirachen",
            initials: "MC",
            avatarTone: "violet",
        },

        timestamp: "18 min ago",
        topic: "Personal reflections",

        content: "Some ideas arrive fully formed. Others need a little room, a few conversations, and time to become something worth keeping.\n\nI've started appreciating the second kind a lot more.",

        reactions: 8,
        replies: 3,
    },

    {
    id: "fragment-002",

    author: {
      name: "Jonah Reed",
      username: "jonahreed",
      initials: "JR",
      avatarTone: "sage",
    },

    timestamp: "42 min ago",
    topic: "Creative practice",

    content: "A small visual study in light, distance, and the quiet beauty of things that exist beyond our immediate view.",

    image: {
      src: "/orphic-planet-artwork.jpg",
      alt: "A cinematic violet planet surrounded by orbital light against a dark cosmic background.",
    },

    reactions: 14,
    replies: 5,
  },

  {
    id: "fragment-003",

    author: {
      name: "Amara Okafor",
      username: "amaraokafor",
      initials: "AO",
      avatarTone: "amber",
    },

    timestamp: "1 hour ago",
    topic: "Open conversations",

    content: "What's one thing you've changed your mind about recently?\n\nI used to think curiosity was about finding better answers. Lately, I think it's also about becoming comfortable with better questions.",

    reactions: 11,
    replies: 4,
  },
];

// Reusable post component.
function FeedPostItem({ post }: { post: FeedPost }){
    return (
        <article className="min-w-0 border-b border-border py-6 first:pt-0">

            {/* Author information */}
            <div className="flex min-w-0 items-center gap-3">

                <div className={`flex size-10 shrink-0 items-center justify-center rounded-full border text-xs font-medium ${avatarStyles[post.author.avatarTone]}`}
                    aria-hidden="true"
                >
                    {post.author.initials}
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">

                        <span className="truncate text-sm font-medium text-foreground">
                            {post.author.name}
                        </span>

                        <span className="text-xs text-muted">
                            @{post.author.username}
                        </span>

                        <span className="text-muted/50" aria-hidden="true">
                            ·
                        </span>

                        <time className="text-xs text-muted">
                            {post.timestamp}
                        </time>
                    </div>

                    <p className="text-accent mt-0.5 text-[11px]">
                        {post.topic}
                    </p>
                </div>
            </div>

            {/* Post content */}
            <div className="mt-4 pl-0 sm:pl-13">
                <p className="text-sm whitespace-pre-line leading-7 text-foreground/90 sm:text-[15px]">
                    {post.content}
                </p>

                {/* Optional image */}
                {post.image && (
                    <div className="mt-4 overflow-hidden rounded-xl border border-border bg-surface">
                        <Image src={post.image.src}
                            alt={post.image.alt}
                            width={1200}
                            height={675}
                            sizes="(max-width: 768px) 100vw,680px"
                            className="h-auto max-h-90 w-full object-cover"
                        />
                    </div>
                )}

                {/* Reaction and reply indicators */}
                <div
                role="group"
                aria-label="Post activity"
                className="mt-5 flex items-center gap-6 text-muted"
                >
                    <span aria-label={`${post.reactions} reactions`}
                        className="inline-flex items-center gap-2 text-xs"
                    >
                        <Heart size={16} strokeWidth={1.7} aria-hidden="true" />
                        {post.reactions}
                    </span>

                    <span aria-label={`${post.replies} replies`}
                        className="inline-flex items-center gap-2 text-xs"
                    >
                        <MessageCircle
                        size={16}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        />
                        {post.replies}
                    </span>
                </div>
            </div>
        </article>
    )
}

const PulseFeed = () => {
  return (
    <section className="min-w-0">

        {/* Greeting */}
        <header className="mb-8">
            <p className="uppercase font-medium text-[11px] tracking-[0.22em] text-accent">
                YOUR SPACE / PULSE
            </p>

            <h1 className={`${displayFont.className} mt-3 text-4xl leading-tight tracking-tight text-foreground sm:text-5xl`}>
                Good morning.
            </h1>

            <p className="max-w-lg mt-3 text-sm leading-7 text-muted">
                Here&apos;s what&apos;s moving across Orphic today.
                Explore new perspectives and join the conversations
                that stay with you.
            </p>
        </header>

        {/* Post composer */}
        <PostComposer />

        {/* Feed */}
        <div className="mt-10">

            <div className="mb-5 flex items-center justify-between">
                <h2 className={`${displayFont.className} text-2xl text-foreground`}>
                    Your current
                </h2>

                <span className="uppercase text-[10px] tracking-[0.16em] text-muted">
                    RECENT
                </span>
            </div>

            <div className="border-t border-border">
                {mockPosts.map((post) => (
                    <FeedPostItem key={post.id} post={post} />
                ))}
            </div>
        </div>

    </section>
  )
}

export default PulseFeed;
