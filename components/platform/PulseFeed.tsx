"use client"

import { useState } from "react";
import Image from "next/image";
import { Heart, MessageCircle } from "lucide-react";
import { displayFont } from "@/app/fonts";

import type {
    AvatarTone,
    FeedPost,
} from "@/features/posts/types";

import { mockPosts } from "@/features/posts/mockData";

import PostComposer from "./PostComposer";

// Consistent avatar styling
const avatarStyles: Record<AvatarTone, string> = {
    violet: "border-accent/25 bg-accent/15 text-accent",
    sage: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    amber: "border-amber-400/20 bg-amber-400/10 text-amber-300",
};

type FeedPostItemProps = {
    post: FeedPost;
    onToggleLike: (postId: string) => void;
};


// Reusable post component.
function FeedPostItem({
    post,
    onToggleLike,
}: FeedPostItemProps) {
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
                    {/* Interactive like button */}
                    <button
                        type="button"
                        onClick={() => onToggleLike(post.id)}
                        aria-pressed={post.likedByYou}
                        aria-label={
                            post.likedByYou
                                ? `Unlike post by ${post.author.name}`
                                : `Like post by ${post.author.name}`
                        }
                        className="inline-flex items-center gap-2 rounded-md
                                   text-xs transition-colors
                                   hover:text-accent
                                   focus-visible:outline-2
                                   focus-visible:outline-offset-4
                                   focus-visible:outline-accent"
                    >
                        <Heart
                            size={16}
                            strokeWidth={1.7}
                            aria-hidden="true"
                            fill={post.likedByYou ? "currentColor" : "none"}
                            className={
                                post.likedByYou
                                    ? "text-accent"
                                    : "text-muted transition-colors hover:text-accent"
                            }
                        />

                        <span>{post.reactions}</span>
                    </button>

                    {/* Comment indicator remains static */}
                    <span
                        aria-label={`${post.replies} replies`}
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

    const [posts, setPosts] = useState<FeedPost[]>(mockPosts);

    const handleToggleLike = (postId: string) => {
        setPosts((currentPosts) =>
            currentPosts.map((post) => {
                if (post.id !== postId) {
                    return post;
                }

                const newLikedState = !post.likedByYou;

                return {
                    ...post,
                    likedByYou: newLikedState,
                    reactions: post.reactions + (newLikedState ? 1 : -1)
                };
            })
        );
    };

    const handleCreatePost = (content: string) => {
        const newPost: FeedPost = {
            id: `fragment-${crypto.randomUUID()}`,

            author: {
                name: "You",
                username: "you",
                initials: "Y",
                avatarTone: "violet",
            },

            timestamp: "Just now",
            topic: "Personal reflections",

            content,

            reactions: 0,
            replies: 0,
            likedByYou: false,
        };

        // Add the new Fragment at the beginning.
        setPosts((currentPosts) => [
            newPost,
            ...currentPosts,
        ])
    }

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
        <PostComposer onCreatePost={handleCreatePost} />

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
                {posts.map((post) => (
                    <FeedPostItem key={post.id} post={post} onToggleLike={handleToggleLike} />
                ))}
            </div>
        </div>

    </section>
)
}

export default PulseFeed;
