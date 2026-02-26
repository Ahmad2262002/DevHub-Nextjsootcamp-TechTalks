/**
 * @component PostCard
 * @description The primary content unit in the feed.
 * Encapsulates post metadata, markdown preview, interactive like/comment systems, and administrative actions for owners.
 */

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { MessageSquare, Heart, Tag, Terminal, Github, Trash2, Send, Loader2, Edit3, Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export interface Post {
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
        githubUrl?: string;
    };
    createdAt: string;
    views?: number;
    likes: (string | { _id: string })[];
    comments: (interface_CommentObject | string)[];
}

export interface interface_CommentObject {
    _id: string;
    author: {
        _id: string;
        name: string;
        username?: string;
    };
    content: string;
    createdAt: string;
}

interface PostCardProps {
    post: Post;
    currentUserId?: string;
}

type Comment = interface_CommentObject | string;

export default function PostCard({ post, currentUserId }: PostCardProps) {
    // 1. Component State: Tracks hydration, interaction counts, and UI visibility
    const [mounted, setMounted] = useState(false);
    const [likesCount, setLikesCount] = useState(post.likes?.length || 0);
    const [isLiked, setIsLiked] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [commentText, setCommentText] = useState("");
    const [comments, setComments] = useState<Comment[]>(post.comments || []);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();

    // 2. Hydration Sync: Match client state with user context after first render
    useEffect(() => {
        setMounted(true);
        if (currentUserId && post.likes) {
            setIsLiked(post.likes.includes(currentUserId));
        }
    }, [currentUserId, post.likes]);

    /**
     * Interaction: handleLike
     * 3. Triggers a POST request to the like API.
     * Updates local state immediately for a responsive feel (optimistic-like behavior).
     */
    const handleLike = async () => {
        if (!currentUserId) {
            router.push("/login");
            return;
        }

        try {
            const res = await fetch(`/api/posts/${post._id}/like`, { method: "POST" });
            if (res.ok) {
                const data = await res.json();
                setLikesCount(data.likesCount);
                setIsLiked(data.hasLiked);
            }
        } catch (err) {
            console.error("Failed to like:", err);
        }
    };

    /**
     * Interaction: handleComment
     * 4. Appends a new comment to the thread.
     * Ensures mandatory fields (content) are present and refreshes the comment list on success.
     */
    const handleComment = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentUserId) {
            router.push("/login");
            return;
        }
        if (!commentText.trim()) return;

        setIsSubmitting(true);
        try {
            const res = await fetch(`/api/posts/${post._id}/comments`, {
                method: "POST",
                body: JSON.stringify({ content: commentText }),
            });
            if (res.ok) {
                const data = await res.json();
                setComments(data.comments);
                setCommentText("");
            }
        } catch (err) {
            console.error("Failed to comment:", err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDeleteComment = async (commentId: string) => {
        toast("Delete comment?", {
            description: "This action cannot be undone.",
            action: {
                label: "Delete",
                onClick: async () => {
                    try {
                        const res = await fetch(`/api/posts/${post._id}/comments/${commentId}`, {
                            method: "DELETE"
                        });
                        if (res.ok) {
                            setComments(comments.filter(c => typeof c === 'object' ? c._id !== commentId : true));
                            toast.success("Comment deleted");
                        } else {
                            toast.error("Failed to delete comment");
                        }
                    } catch (err) {
                        console.error("Failed to delete comment:", err);
                        toast.error("An error occurred");
                    }
                }
            },
            cancel: {
                label: "Cancel",
                onClick: () => { }
            }
        });
    };

    const handleDelete = async () => {
        toast("Delete post?", {
            description: "Are you sure you want to delete this post? This cannot be undone.",
            action: {
                label: "Delete",
                onClick: async () => {
                    try {
                        const res = await fetch(`/api/posts/${post._id}`, { method: "DELETE" });
                        if (res.ok) {
                            toast.success("Post deleted successfully");
                            router.refresh();
                        } else {
                            toast.error("Failed to delete post.");
                        }
                    } catch (err) {
                        console.error("Failed to delete:", err);
                        toast.error("An error occurred while deleting the post.");
                    }
                }
            },
            cancel: {
                label: "Cancel",
                onClick: () => { }
            }
        });
    };

    /**
     * Security Check: isOwner
     * 5. Checks if the current authenticated user matches the post author.
     * Enables administrative UI (Edit/Delete) only for owners.
     */
    const isOwner = currentUserId === (post.author?._id || "");

    return (
        <div className="dev-card p-0 flex flex-col group h-full">
            {/* Card Header (Terminal Style) */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-slate-900/30">
                <div className="flex items-center gap-1.5">
                    <div className="size-2 rounded-full bg-slate-700"></div>
                    <span className="text-[10px] font-mono text-slate-500 font-bold tracking-widest uppercase truncate max-w-[150px]">
                        PUBLIC_THREAD
                    </span>
                </div>
                <span className="text-[10px] font-mono text-slate-600 font-bold">
                    {mounted ? new Date(post.createdAt).toLocaleDateString() : "---"}
                </span>
            </div>

            <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <div className="size-6 rounded bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                            <Terminal size={12} />
                        </div>
                        <Link href={`/profile/${post.author?.username || "dev_hub"}`}>
                            <span className="text-xs font-black text-slate-400 uppercase tracking-tighter hover:text-blue-400 cursor-pointer transition-colors">
                                {post.author?.name || "Anonymous"}
                            </span>
                        </Link>
                    </div>

                    <div className="flex items-center gap-2">
                        <a
                            href={post.author?.githubUrl || `https://github.com/${post.author?.username}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-500 hover:text-white hover:border-slate-500 transition-all flex items-center gap-1.5"
                            title="View GitHub Profile"
                        >
                            <Github size={12} />
                        </a>
                        {isOwner && (
                            <div className="flex items-center bg-slate-800/40 border border-slate-700/50 rounded-lg overflow-hidden">
                                <Link
                                    href={`/posts/${post._id}/edit`}
                                    className="p-1.5 text-slate-500 hover:text-blue-400 hover:bg-blue-500/10 transition-all"
                                    title="Edit Post"
                                >
                                    <Edit3 size={12} />
                                </Link>
                                <div className="w-px h-3 bg-slate-700/50"></div>
                                <button
                                    onClick={handleDelete}
                                    className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
                                    title="Delete Post"
                                >
                                    <Trash2 size={12} />
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <Link href={`/posts/${post._id}`} className="block mb-2 group/title">
                    <h2 className="text-lg font-black text-white leading-tight group-hover/title:text-blue-500 transition-colors tracking-tight">
                        {post.title}
                    </h2>
                </Link>

                {post.image && (
                    <div className="mb-4 rounded-lg overflow-hidden border border-slate-800 bg-slate-950 aspect-[3/2] max-h-[180px] relative group/image">
                        <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            unoptimized
                            className="object-cover transition-transform duration-700 group-hover/image:scale-110"
                        />
                        <div className="absolute top-2 right-2 px-2 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[8px] font-mono text-blue-400 opacity-0 group-hover/image:opacity-100 transition-opacity">
                            ASSET_LOADED::SUCCESS
                        </div>
                    </div>
                )}

                <p className="text-slate-400 text-xs leading-relaxed line-clamp-2 mb-4 font-medium">
                    {post.content}
                </p>

                <div className="mt-auto">
                    <div className="flex gap-2 flex-wrap mb-6">
                        {post.tags?.map(tag => (
                            <Link
                                href={`/posts?tag=${tag}`}
                                key={tag}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800/50 border border-slate-700 text-[10px] font-bold text-slate-400 hover:border-blue-500/50 hover:text-white transition-all cursor-pointer uppercase"
                            >
                                <Tag size={8} />
                                {tag}
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-800/50">
                        <div className="flex items-center gap-4 text-slate-500">
                            <button
                                onClick={handleLike}
                                className={`flex items-center gap-1.5 text-[10px] font-black transition-colors ${isLiked ? "text-red-500" : "hover:text-red-500"}`}
                            >
                                <Heart size={14} className={isLiked ? "fill-current" : ""} />
                                {likesCount}
                            </button>
                            <button
                                onClick={() => setShowComments(!showComments)}
                                className={`flex items-center gap-1.5 text-[10px] font-black transition-colors ${showComments ? "text-blue-500" : "hover:text-blue-500"}`}
                            >
                                <MessageSquare size={14} />
                                {comments.length}
                            </button>
                            <div className="flex items-center gap-1.5 text-[10px] font-black pointer-events-none">
                                <Eye size={14} />
                                {post.views || 0}
                            </div>
                        </div>
                    </div>


                    {showComments && (
                        <div className="mt-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                            <form onSubmit={handleComment} className="flex gap-2">
                                <input
                                    type="text"
                                    value={commentText}
                                    onChange={(e) => setCommentText(e.target.value)}
                                    placeholder="Add a comment..."
                                    className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-blue-500 transition-all font-medium"
                                />
                                <button
                                    type="submit"
                                    disabled={isSubmitting || !commentText.trim()}
                                    className="p-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                                </button>
                            </form>

                            <div className="space-y-3 max-h-48 overflow-y-auto pr-1 flex flex-col scrollbar-hide">
                                {comments.length > 0 ? (
                                    comments.map((comment, i) => {
                                        // Handle both old string format and new object format for backward compatibility
                                        const isObject = typeof comment === "object";
                                        const authorName = isObject ? (comment.author?.name || "Dev") : comment.split(": ")[0];
                                        const content = isObject ? comment.content : comment.split(": ").slice(1).join(": ");
                                        const isCommentOwner = isObject && (currentUserId === (comment as interface_CommentObject).author?._id);
                                        // Use stable _id as key, fallback to index only for legacy string comments
                                        const commentKey = isObject ? (comment as interface_CommentObject)._id : `legacy-comment-${i}`;

                                        return (
                                            <div key={commentKey} className="flex items-start justify-between group/comment">
                                                <div className="text-[11px] leading-relaxed">
                                                    {isObject && (comment as interface_CommentObject).author?.username ? (
                                                        <Link href={`/profile/${(comment as interface_CommentObject).author.username}`} className="font-black text-slate-300 hover:text-blue-500 hover:underline transition-colors uppercase tracking-tighter mr-2">
                                                            {authorName}
                                                        </Link>
                                                    ) : (
                                                        <span className="font-black text-slate-300 uppercase tracking-tighter mr-2">{authorName}</span>
                                                    )}
                                                    <span className="text-slate-500 font-medium">{content}</span>
                                                </div>
                                                {isCommentOwner && (
                                                    <button onClick={() => handleDeleteComment((comment as interface_CommentObject)._id)} className="p-1 rounded text-slate-700 hover:text-red-500 opacity-0 group-hover/comment:opacity-100 transition-all" title="Delete comment">
                                                        <Trash2 size={10} />
                                                    </button>
                                                )}
                                            </div>
                                        );
                                    })
                                ) : (
                                    <p className="text-[10px] font-mono text-slate-600 italic">No comments yet.</p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
