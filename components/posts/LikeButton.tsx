"use client";

import { useState, useEffect } from "react";
import { Heart, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react"; // Assuming next-auth/react for client-side session access

/**
 * @component LikeButton
 * @description A high-end, interactive appreciation trigger for transmissions.
 * Features optimistic UI updates, micro-animations, and identity-aware logic.
 */
interface LikeButtonProps {
    postId: string;
    initialLikes?: string[]; // Optional: if provided by parent (server component)
}

export default function LikeButton({ postId, initialLikes = [] }: LikeButtonProps) {
    const { data: session } = useSession();
    const router = useRouter();

    // 1. Core State
    const [likesCount, setLikesCount] = useState(initialLikes.length);
    const [isLiked, setIsLiked] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    // 2. Hydration & Identity Sync
    useEffect(() => {
        setIsMounted(true);
        if (session?.user?.id && initialLikes.length > 0) {
            setIsLiked(initialLikes.includes(session.user.id));
        }
    }, [session?.user?.id, initialLikes]);

    /**
     * Interaction: handleLike
     * Triggers optimistic updates followed by server synchronization.
     */
    const handleLike = async () => {
        if (!session) {
            router.push("/login");
            return;
        }

        if (isLoading) return;

        // Optimistic Update
        const prevLiked = isLiked;
        const prevCount = likesCount;

        setIsLiked(!prevLiked);
        setLikesCount(prevCount + (prevLiked ? -1 : 1));
        setIsLoading(true);

        try {
            const res = await fetch(`/api/posts/${postId}/like`, {
                method: "POST",
                headers: { "Content-Type": "application/json" }
            });

            if (!res.ok) {
                throw new Error("Sync failed");
            }

            const data = await res.json();
            // Refine local state with server truth
            setLikesCount(data.likesCount);
            setIsLiked(data.hasLiked);
        } catch (err) {
            console.error("LIKE_SYNC_FAILURE:", err);
            // Revert on failure
            setIsLiked(prevLiked);
            setLikesCount(prevCount);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isMounted) return (
        <div className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-slate-800/20 border border-slate-800 animate-pulse">
            <div className="size-4 rounded-full bg-slate-700" />
            <div className="w-8 h-3 bg-slate-700 rounded" />
        </div>
    );

    return (
        <button
            onClick={handleLike}
            disabled={isLoading}
            className={`
                flex items-center gap-2 px-6 py-2.5 rounded-xl 
                font-mono font-black text-[10px] uppercase tracking-[0.2em]
                transition-all duration-300 active:scale-95
                ${isLiked
                    ? "bg-red-500/10 border border-red-500/50 text-red-500 shadow-lg shadow-red-900/20"
                    : "bg-slate-800/40 border border-slate-700 text-slate-400 hover:border-red-500/50 hover:text-red-400 hover:bg-red-500/5"}
            `}
        >
            {isLoading ? (
                <Loader2 size={14} className="animate-spin" />
            ) : (
                <Heart size={14} className={isLiked ? "fill-current" : ""} />
            )}
            <span>
                {likesCount} {likesCount === 1 ? "Appreciation" : "Appreciations"}
            </span>
        </button>
    );
}
