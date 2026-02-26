/**
 * PostsPage Component
 * 
 * Renders the global community feed. 
 * It retrieves 'transmissions' (posts) from the database and displays them in a responsive grid.
 */

import PostCard, { Post as PostInterface } from "@/components/PostCard"; // Individual post display component.
import { connectToDatabase } from "@/lib/db"; // Database connection logic.
import Post from "@/models/Post"; // Post data model.
import { Metadata } from "next";
import Link from "next/link";
import { Plus, Terminal, Zap, Tag } from "lucide-react"; // UI Icons.

/**
 * Metadata for the 'Explore Posts' route.
 */
export const metadata: Metadata = {
    title: "Explore Transmissions",
    description: "Browse the latest code transmissions from the community.",
};

interface Author {
    _id: string;
    name: string;
    username: string;
    image?: string;
    githubUrl?: string;
}

interface PostType {
    _id: string;
    title: string;
    slug: string;
    content: string;
    image?: string;
    tags?: string[];
    author: Author;// Use the Author interface for consistency
    createdAt: string;
    likes: (string | { _id: string })[];
    comments: {
        _id: string;
        author: {
            _id: string;
            name: string;
            username: string;
            image?: string;
        };
        content: string;
        createdAt: string;
    }[];
}

/**
 * getPosts: Data Fetching helper
 * Retrieves posts based on optional tag filters, sorted by newest first.
 */
async function getPosts(tag?: string) {
    await connectToDatabase();
    const query: Record<string, unknown> = {};
    if (tag) {
        query.tags = tag;
    }
    // Fetch posts, populate 'author' ref, sort descending, and return lean objects.
    const posts = await Post.find(query)
        .populate("author", "name username image")
        .sort({ createdAt: -1 })
        .lean();

    return JSON.parse(JSON.stringify(posts));
}

/**
 * PageProps: Dynamic search parameters for filtering.
 */
interface PageProps {
    searchParams: Promise<{ tag?: string }>;
}

/**
 * PostsPage (Server Component)
 */
export default async function PostsPage({ searchParams }: PageProps) {
    // 1. Parameter Extraction: Check if user is filtering by a specific topic/tag.
    const { tag } = await searchParams;

    // 2. Data Retrieval: Pull the collection of transmissions from MongoDB.
    const posts = await getPosts(tag);

    return (
        // Layout container for the community feed.
        <div className="container-max py-10">

            {/* Header: Displays feed identifier and the 'Broadcast' (Create) trigger. */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tighter uppercase flex items-center gap-3">
                        <Terminal size={32} className="text-blue-500" />
                        GLOBAL_FEED
                    </h1>
                    <p className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-[0.3em] mt-2 flex items-center gap-2">
                        <Zap size={12} className="text-emerald-500" />
                        Status: Receiving Transmissions...
                    </p>
                </div>

                {/* Navigation to post creation route. */}
                <Link href="/posts/new" className="group relative flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-white text-black font-black uppercase tracking-wider hover:bg-blue-600 hover:text-white transition-all duration-500 shadow-2xl active:scale-95">
                    <Plus size={18} />
                    New Transmission
                    {/* Decorative glow effect for premium feel. */}
                    <div className="absolute inset-0 rounded-2xl bg-blue-500 blur-xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
                </Link>
            </div>

            {/* Active Filter Badge: Shown when the user is browsing a specific tag. */}
            {tag && (
                <div className="flex items-center gap-4 mb-8">
                    <span className="text-xs text-slate-400 font-mono font-bold">MODE::FILTERING_BY::</span>
                    <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest rounded-lg flex items-center gap-2 animate-pulse">
                        <Tag size={12} /> #{tag}
                    </span>
                    <Link href="/posts" className="text-[10px] font-mono font-bold text-slate-500 hover:text-red-400 uppercase tracking-[0.2em] transition-colors">
                        [CLOSE_TERMINAL]
                    </Link>
                </div>
            )}

            {/* Content Grid: Dynamically renders PostCard components. */}
            {posts && posts.length > 0 ? (
                // Responsive grid: 1 col on mobile, 2 on tablet, 3 on desktop.
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post: PostType) => (
                        // Map each post data object to a serialized PostCard.
                        <PostCard key={post._id.toString()} post={post as any} />
                    ))}
                </div>
            ) : (
                // Fallback: Displayed when the database collection is empty or filters yield no results.
                <div className="text-center py-40 border-2 border-dashed border-slate-800 rounded-3xl">
                    <p className="text-slate-500 font-mono font-bold uppercase tracking-widest text-sm">
                        Zero Transmissions Detected In This Sector
                    </p>
                    <Link href="/posts" className="text-blue-500 hover:text-blue-400 font-black text-xs uppercase tracking-widest mt-4 inline-block underline">
                        BACK_TO_MAIN_FEED
                    </Link>
                </div>
            )}
        </div>
    );
}
