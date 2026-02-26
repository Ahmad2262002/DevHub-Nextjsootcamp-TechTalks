/**
 * @component FeedArea
 * @description Client-side container for the discovery feed.
 * Manages filtering logic (Latest vs Top Rated) and renders the list of interactive PostCards.
 */

"use client";

import { useState } from "react";
import PostCard from "@/components/PostCard";

interface Post {
    _id: string;
    title: string;
    slug: string;
    content: string;
    image?: string;
    tags?: string[];
    author: {
        _id: string;
        name: string;
        username: string;
        image?: string;
    };
    createdAt: string;
    likes: (string | { _id: string })[];
    comments: (string | { _id: string; author: { _id: string; name: string }; content: string; createdAt: string })[];
}

interface FeedAreaProps {
    initialPosts: Post[];
    currentUserId?: string;
}

export default function FeedArea({ initialPosts, currentUserId }: FeedAreaProps) {
    // 1. Local State: Tracks the active filter mode (Latest activity vs Top Rated)
    const [filter, setFilter] = useState<"latest" | "top">("latest");

    // 2. Logic Derivation: Compute the subset of posts to display based on the filter
    // - Latest: Shows all posts sorted by date (inherited from initialPosts)
    // - Top Rated: Filter posts that have achieved a community milestone of >= 10 likes
    const filteredPosts = filter === "latest"
        ? initialPosts
        : initialPosts.filter(post => (post.likes?.length || 0) >= 10);

    return (
        <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-black text-white uppercase tracking-tighter">YOUR_FEED</h1>

                {/* 3. Filter Controls: Toggle buttons to switch application state */}
                <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/5">
                    <button
                        onClick={() => setFilter("latest")}
                        className={`px-4 py-1.5 text-[10px] font-mono font-black uppercase tracking-widest rounded-lg transition-all ${filter === "latest"
                            ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                            : "text-slate-500 hover:text-slate-300"
                            }`}
                    >
                        LATEST
                    </button>
                    <button
                        onClick={() => setFilter("top")}
                        className={`px-4 py-1.5 text-[10px] font-mono font-black uppercase tracking-widest rounded-lg transition-all ${filter === "top"
                            ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                            : "text-slate-500 hover:text-slate-300"
                            }`}
                    >
                        TOP_RATED
                    </button>
                </div>
            </div>

            <div className="space-y-6">
                {filteredPosts.length > 0 ? (
                    filteredPosts.map((post) => (
                        <PostCard key={post._id} post={post} currentUserId={currentUserId} />
                    ))
                ) : (
                    <div className="text-center py-20 glass-panel rounded-2xl border border-dashed border-white/5">
                        <h3 className="text-lg font-bold text-slate-400 uppercase tracking-widest">
                            {filter === "top" ? "NO_TOP_RECORDS" : "NO_ACTIVITY_DETECTED"}
                        </h3>
                        <p className="text-slate-600 mt-2 font-mono text-xs uppercase">
                            {filter === "top" ? "REQUIRE_MINIMUN_10_LIKES" : "INITIATE_CONTENT_CREATION_SEQUENCE"}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
