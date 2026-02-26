"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { MessageSquare, Send, Loader2, Trash2, Terminal } from "lucide-react";
import Image from "next/image";
import { format } from "date-fns";
import { toast } from "sonner";
import Link from "next/link";

interface Comment {
    _id: string;
    author: {
        _id: string;
        name: string;
        username: string;
        image?: string;
    };
    content: string;
    createdAt: string;
}

interface CommentSectionProps {
    postId: string;
}

export default function CommentSection({ postId }: CommentSectionProps) {
    const { data: session } = useSession();
    const [comments, setComments] = useState<Comment[]>([]);
    const [commentText, setCommentText] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const fetchComments = async () => {
            try {
                const res = await fetch(`/api/posts/${postId}/comments`);
                if (res.ok) {
                    const data = await res.json();
                    setComments(data.comments || []);
                }
            } catch (err) {
                console.error("Failed to fetch comments:", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchComments();
    }, [postId]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!session?.user) {
            toast.error("Please login to comment");
            return;
        }
        if (!commentText.trim()) return;

        setIsSubmitting(true);
        try {
            const res = await fetch(`/api/posts/${postId}/comments`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ content: commentText }),
            });

            if (res.ok) {
                const data = await res.json();
                setComments(data.comments);
                setCommentText("");
                toast.success("Comment posted!");
            } else {
                toast.error("Failed to post comment");
            }
        } catch (err) {
            console.error("Failed to post comment:", err);
            toast.error("An error occurred");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (commentId: string) => {
        try {
            const res = await fetch(`/api/posts/${postId}/comments/${commentId}`, {
                method: "DELETE",
            });

            if (res.ok) {
                setComments(comments.filter((c) => c._id !== commentId));
                toast.success("Comment deleted");
            } else {
                toast.error("Failed to delete comment");
            }
        } catch (err) {
            console.error("Failed to delete comment:", err);
            toast.error("An error occurred");
        }
    };

    return (
        <div className="space-y-8">
            {/* Input Area */}
            <div className="dev-card p-6 bg-slate-900/50">
                <div className="flex items-center gap-2 mb-4">
                    <Terminal size={14} className="text-blue-500" />
                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">
                        INPUT_STREAM::NEW_COMMENT
                    </span>
                </div>

                <form onSubmit={handleSubmit} className="relative">
                    <textarea
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder={session?.user ? "Enter your thoughts..." : "Please log in to leave a comment"}
                        disabled={!session?.user || isSubmitting}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-300 focus:outline-none focus:border-blue-500/50 transition-all min-h-[100px] resize-none disabled:opacity-50"
                    />
                    <div className="absolute bottom-3 right-3 flex items-center gap-3">
                        <span className="text-[10px] font-mono text-slate-600 font-bold uppercase tracking-widest hidden sm:inline">
                            UTF-8_ENCODED
                        </span>
                        <button
                            type="submit"
                            disabled={!session?.user || isSubmitting || !commentText.trim()}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                        >
                            {isSubmitting ? (
                                <Loader2 size={12} className="animate-spin" />
                            ) : (
                                <Send size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            )}
                            Transmit
                        </button>
                    </div>
                </form>
            </div>

            {/* Comments List */}
            <div className="space-y-6">
                {isLoading ? (
                    <div className="flex items-center justify-center py-10">
                        <Loader2 className="text-blue-500 animate-spin" />
                    </div>
                ) : comments.length > 0 ? (
                    comments.map((comment) => (
                        <div key={comment._id} className="group relative flex gap-4 animate-in fade-in slide-in-from-left-2 duration-500">
                            {/* Author Image */}
                            <div className="shrink-0">
                                <Link href={`/profile/${comment.author.username}`}>
                                    <div className="size-10 rounded-lg bg-slate-800 border border-slate-700 overflow-hidden hover:border-blue-500 transition-colors">
                                        {comment.author.image ? (
                                            <Image
                                                src={comment.author.image}
                                                alt={comment.author.name}
                                                width={40}
                                                height={40}
                                                unoptimized
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold">
                                                {comment.author.name.charAt(0)}
                                            </div>
                                        )}
                                    </div>
                                </Link>
                            </div>

                            {/* Content */}
                            <div className="flex-1 space-y-1">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Link href={`/profile/${comment.author.username}`}>
                                            <span className="text-xs font-black text-white hover:text-blue-500 transition-colors uppercase tracking-tight">
                                                {comment.author.name}
                                            </span>
                                        </Link>
                                        <span className="text-[8px] font-mono text-slate-600 font-bold uppercase tracking-widest bg-slate-800/50 px-1.5 py-0.5 rounded">
                                            @{comment.author.username}
                                        </span>
                                    </div>
                                    <span className="text-[10px] font-mono text-slate-600 font-bold">
                                        {format(new Date(comment.createdAt), "HH:mm_dd.MM.yy")}
                                    </span>
                                </div>
                                <div className="dev-card p-4 bg-slate-900/30 border-slate-800/50 group-hover:border-slate-700 transition-colors">
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        {comment.content}
                                    </p>
                                </div>

                                {session?.user?.id === comment.author._id && (
                                    <button
                                        onClick={() => handleDelete(comment._id)}
                                        className="absolute -right-2 -top-2 p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-600 hover:text-red-500 hover:border-red-500/50 transition-all opacity-0 group-hover:opacity-100 shadow-xl"
                                        title="Delete Comment"
                                    >
                                        <Trash2 size={12} />
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 border border-dashed border-slate-800 rounded-2xl">
                        <MessageSquare size={24} className="mx-auto text-slate-700 mb-4 opacity-20" />
                        <p className="text-[10px] font-mono font-bold text-slate-600 uppercase tracking-widest">
                            Zero_Feedback_Detected
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
