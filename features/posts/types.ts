export type AvatarTone = "violet" | "sage" | "amber";

export type PostAuthor = {
    name: string;
    username: string;
    initials: string;
    avatarTone: AvatarTone;
};

export type PostImage = {
    src: string;
    alt: string;
};

export type FeedPost = {
    id: string;
    author: PostAuthor;
    timestamp: string;
    topic: string;
    content: string;

    // A post doesn't always need an image.
    image?: PostImage;

    reactions: number;
    replies: number;

    // Whether the current demo user has liked this post.
    likedByYou: boolean;
};