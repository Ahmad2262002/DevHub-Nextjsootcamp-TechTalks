// Shared TypeScript types for DEV_HUB
// Import from here instead of using `any` anywhere in the project

export interface Author {
    _id: string;
    name: string;
    username?: string;
    image?: string;
    githubUrl?: string;
}

export interface Comment {
    _id: string;
    author: Author;
    content: string;
    createdAt: string;
}

export interface Post {
    _id: string;
    title: string;
    slug?: string;
    content: string;
    image?: string;
    tags: string[];
    author: Author;
    likes: string[];
    comments: Comment[];
    createdAt: string;
    updatedAt?: string;
    views?: number;
}

export interface UserProfile {
    _id: string;
    name: string;
    email?: string;
    username?: string;
    image?: string;
    bio?: string;
    location?: string;
    websiteUrl?: string;
    githubUrl?: string;
    skills: string[];
    createdAt?: string;
}

export interface UserStats {
    totalPosts: number;
    totalLikes: number;
    totalComments: number;
}

// Server action return types
export type ActionState = { error: string } | { success: boolean } | null;
