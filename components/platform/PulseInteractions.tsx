"use client";

import { useState } from "react";

import type { FeedPost } from "@/features/posts/types";
import { mockPosts } from "@/features/posts/mockData";

import PostComposer from "./PostComposer";
import FeedPostItem from "./FeedPostItem";


const PulseInteractions = () => {

    // Central feed state.
  const [posts, setPosts] = useState<FeedPost[]>(mockPosts);

  // Like / unlike a post.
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
          reactions: post.reactions + (newLikedState ? 1 : -1),
        };
      })
    );
  };

  // Create a new Fragment.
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

    // Add the new post without mutating existing posts.
    setPosts((currentPosts) => [
      newPost,
      ...currentPosts,
    ]);
  };

  return (
    <div className="min-w-0">

      {/* Composer */}
      <PostComposer onCreatePost={handleCreatePost} />

      {/* Feed */}
      <div className="mt-10">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-display text-foreground">
            Your current
          </h2>

          <span className="text-[10px] uppercase
            tracking-[0.16em] text-muted">
            RECENT
          </span>
        </div>

        <div className="border-t border-border">
          {posts.map((post) => (
            <FeedPostItem
              key={post.id}
              post={post}
              onToggleLike={handleToggleLike}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default PulseInteractions;
