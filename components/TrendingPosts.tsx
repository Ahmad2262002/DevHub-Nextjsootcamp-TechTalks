
"use client";

import { useState, useEffect } from "react";
import { TrendingUp, MessageSquare, Loader2 } from "lucide-react";
import Link from "next/link";

interface TrendingPost {
    _id: string;
    title: string;
    views: number;
}

export default function TrendingPosts() {
    const [posts, setPosts] = useState<TrendingPost[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTrending = async () => {
            try {
                const res = await fetch("/api/posts");
                if (res.ok) {
                    const data = await res.json();
                    // Sort by views descending before slicing
                    const sortedPosts = data.sort((a: TrendingPost, b: TrendingPost) => b.views - a.views);
                    setPosts(sortedPosts.slice(0, 3));
                }
            } catch (err) {
                console.error("Failed to fetch trending posts", err);
            } finally {
                setLoading(false);
            }
        };

        fetchTrending();
    }, []);

    return (
        <div className="dev-card p-6">
            <h3 className="flex items-center gap-2 text-xs font-black text-white uppercase tracking-[0.2em] mb-6">
                <TrendingUp size={14} className="text-emerald-500" />
                TRENDING_THREADS
            </h3>

            {loading ? (
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="animate-pulse flex flex-col gap-2">
                            <div className="h-3 bg-slate-800 rounded w-3/4"></div>
                            <div className="h-2 bg-slate-800 rounded w-1/2"></div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="space-y-6">
                    {posts.length > 0 ? (
                        posts.map((post) => (
                            <Link key={post._id} href={`/posts/${post._id}`} className="block group">
                                <h4 className="text-xs font-bold text-slate-300 group-hover:text-blue-400 transition-colors uppercase leading-relaxed mb-1 line-clamp-2">
                                    {post.title}
                                </h4>
                                <div className="flex items-center gap-3 text-[10px] font-mono text-slate-600 font-bold uppercase tracking-tight">
                                    <span className="flex items-center gap-1">
                                        <TrendingUp size={10} /> {post.views || 0} hits
                                    </span>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <p className="text-[10px] font-mono text-slate-600 italic">EMPTY_SET_RETURNED</p>
                    )}
                </div>
            )}
        </div>
    );
}
