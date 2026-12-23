
import type { FeedPost } from "./types";

export const mockPosts: FeedPost[] = [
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

    content:
      "Some ideas arrive fully formed. Others need a little room, a few conversations, and time to become something worth keeping.\n\nI've started appreciating the second kind a lot more.",

    reactions: 8,
    replies: 3,
    likedByYou: false,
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

    content:
      "A small visual study in light, distance, and the quiet beauty of things that exist beyond our immediate view.",

    image: {
      src: "/orphic-planet-artwork.jpg",
      alt: "A cinematic violet planet surrounded by orbital light against a dark cosmic background.",
    },

    reactions: 14,
    replies: 5,
    likedByYou: true,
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

    content:
      "What's one thing you've changed your mind about recently?\n\nI used to think curiosity was about finding better answers. Lately, I think it's also about becoming comfortable with better questions.",

    reactions: 11,
    replies: 4,
    likedByYou: false,
  },
];