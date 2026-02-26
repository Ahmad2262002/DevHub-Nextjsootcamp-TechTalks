/**
 * PostDetailsPage Component
 * 
 * Displays the full content of a single transmission, including interactions 
 * like comments and appreciation (likes).
 */

import { connectToDatabase } from "@/lib/db"; // Internal DB connecting utility.
import Post from "@/models/Post"; // Post schema.
import { notFound } from "next/navigation"; // 404 trigger for missing transmissions.
import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns"; // Date formatting library.
import CommentSection from "@/components/posts/CommentSection"; // Recursive comment rendering.
import LikeButton from "@/components/posts/LikeButton"; // Interactive appreciation trigger.
import { auth } from "@/auth"; // Identity session.
import { ArrowLeft, Calendar, Tag, Edit3, Terminal, Eye, Heart } from "lucide-react"; // UI Icons.
import { Metadata } from "next";

/**
 * Props: Dynamic ID from the URL slug.
 */
interface Author {
    _id: string;
    name: string;
    username: string;
    image?: string;
    email?: string;
    githubUrl?: string;
}



interface Props {
    params: Promise<{ postId: string }>;
}

/**
 * generateMetadata: Dynamic SEO for individual posts.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { postId } = await params;
    await connectToDatabase();
    // Retrieve post and only basic author info for the metadata preview.
    const post = await Post.findById(postId).populate("author", "name");

    return {
        title: post?.title || "Transmission Details",
        description: post?.content?.substring(0, 160) || "Read the full transmission on DEV_HUB.",
    };
}

/**
 * PostDetailsPage (Server Component)
 */
export default async function PostDetailsPage({ params }: Props) {
    // 1. Session & Parameter Retrieval.
    const { postId } = await params;
    const session = await auth();

    // 2. Database Operation: Pull the complete transmission data block and update analytics.
    await connectToDatabase();

    // Atomically increment view count.
    const post = await Post.findByIdAndUpdate(
        postId,
        { $inc: { views: 1 } },
        { new: true }
    )
        .populate("author", "name username image email")
        .lean();

    // 3. Validation: If the post ID doesn't correlate to a record, show 404.
    if (!post) {
        notFound();
    }

    // Determine authorization for administrative actions (like editing).
    const isAuthor = session?.user?.email === (post.author as Author).email;

    return (
        // Main bento-inspired container for the transmission.
        <div className="container-max py-10 max-w-4xl">

            {/* Navigation: Breadcrumb back to the collective feed. */}
            <Link href="/posts" className="inline-flex items-center gap-2 text-[10px] font-mono font-bold text-slate-500 hover:text-blue-400 transition-colors uppercase tracking-[0.2em] mb-8 group">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                Back to Feed
            </Link>

            {/* Post Surface: The primary display unit. */}
            <article className="dev-card p-0 overflow-hidden mb-12 shadow-2xl shadow-blue-900/10">

                {/* 4. Identity & Metadata Header. */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-6 border-b border-slate-800 bg-slate-900/30">
                    <div className="flex items-center gap-4">
                        {/* Author Avatar with specialized framing. */}
                        <div className="size-10 rounded-xl bg-slate-800 border-2 border-slate-700 overflow-hidden shadow-inner">
                            {(post.author as Author).image ? (
                                <Image src={(post.author as Author).image || ""} alt={(post.author as Author).name} width={40} height={40} unoptimized className="object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-600 font-bold">
                                    {(post.author as Author).name?.charAt(0)}
                                </div>
                            )}
                        </div>
                        <div>
                            <p className="text-white font-black text-sm uppercase tracking-tight">{(post.author as Author).name}</p>
                            <p className="text-blue-500 font-mono font-bold text-[10px] tracking-widest uppercase">@{(post.author as Author).username || "dev_kernel"}</p>
                        </div>
                    </div>

                    {/* Engagement Stats & Timestamp. */}
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3 text-[10px] font-mono font-bold uppercase tracking-widest">
                            <span className="flex items-center gap-1.5 text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">
                                <Eye size={12} /> {post.views || 0}
                            </span>
                            <span className="flex items-center gap-1.5 text-red-500 bg-red-500/10 px-2 py-1 rounded">
                                <Heart size={12} /> {(post.likes as string[])?.length || 0}
                            </span>
                        </div>
                        <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest border-l border-slate-800 pl-6">
                            <Calendar size={12} />
                            {format(new Date(post.createdAt), "MMM dd, yyyy")}
                        </div>
                    </div>
                </div>

                {/* 5. Content Body: Displays the transmission payload. */}
                <div className="p-8 md:p-12">
                    <div className="flex items-center gap-2 mb-6">
                        <Terminal size={14} className="text-blue-500" />
                        <span className="text-[10px] font-mono font-bold text-slate-600 uppercase tracking-[0.2em]">TRANSMISSION_PAYLOAD</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-10 uppercase leading-none italic decoration-blue-500 underline-offset-8">
                        {post.title}
                    </h1>

                    {/* Tag Cloud. */}
                    {post.tags && (post.tags as string[]).length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-12">
                            {(post.tags as string[]).map((tag: string) => (
                                <span key={tag} className="px-3 py-1.5 bg-slate-800 border border-slate-700 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-lg hover:border-blue-500 hover:text-white transition-colors cursor-default flex items-center gap-2">
                                    <Tag size={10} /> {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Content Payload. */}
                    <div className="prose prose-invert prose-slate max-w-none text-slate-300 font-medium leading-[1.8] text-lg whitespace-pre-wrap">
                        {post.content}
                    </div>
                </div>

                {/* 6. Interaction Footer. */}
                <div className="p-6 border-t border-slate-800 bg-slate-900/20 flex flex-wrap items-center justify-between gap-4">
                    {/* Like Action. */}
                    <LikeButton postId={postId.toString()} initialLikes={(post.likes as any[])?.map(id => id.toString()) || []} />

                    {/* Author Controls. */}
                    {isAuthor && (
                        <Link href={`/posts/${postId}/edit`} className="flex items-center gap-2 text-[10px] font-mono font-bold text-white bg-blue-600 hover:bg-blue-500 transition-colors uppercase tracking-[0.2em] px-6 py-2.5 rounded-xl shadow-lg shadow-blue-900/20 active:scale-95">
                            <Edit3 size={14} />
                            Modify Signal
                        </Link>
                    )}
                </div>
            </article>

            {/* 7. Feedback Loops: The recursive comment system. */}
            <div className="mt-20 border-t border-slate-800 pt-16">
                <div className="flex items-center gap-3 mb-10">
                    <div className="size-2 rounded-full bg-emerald-500"></div>
                    <h2 className="text-xl font-black text-white uppercase tracking-tighter">Community Feedback</h2>
                </div>
                <CommentSection postId={postId.toString()} />
            </div>
        </div>
    );
}

