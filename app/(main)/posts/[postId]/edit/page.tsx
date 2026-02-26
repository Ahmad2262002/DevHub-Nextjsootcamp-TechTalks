/**
 * EditPostPage Component
 * 
 * Allows authors to modify their existing transmissions.
 * Implements strict security guards to prevent unauthorized editing of posts.
 */

import PostForm from "@/components/forms/PostForm"; // Shared form component for creation/editing.
import { auth } from "@/auth"; // Identity verification helper.
import { connectToDatabase } from "@/lib/db"; // MongoDB connecting logic.
import Post from "@/models/Post"; // Post document schema.
import { redirect, notFound } from "next/navigation"; // Navigation utilities.
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Edit3 } from "lucide-react"; // UI Icons.

/**
 * Metadata for the 'Edit Transmission' route.
 */
export const metadata: Metadata = {
    title: "Edit Transmission",
    description: "Modify your code transmission.",
};

/**
 * Props: Expects dynamic postId parameter from the URL.
 */
interface Author {
    email: string;
}

interface Props {
    params: Promise<{ postId: string }>;
}

/**
 * EditPostPage (Server Component)
 */
export default async function EditPostPage({ params }: Props) {
    // 1. Context Retrieval: Get identifiers for the post and the session user.
    const { postId } = await params;
    const session = await auth();

    // 2. Gateway Guard: Force login if no session is active.
    if (!session) {
        redirect("/login");
    }

    // 3. Database Operation: Pull the record to evaluate ownership.
    await connectToDatabase();
    const post = await Post.findById(postId).lean();

    // 4. Record Validation: If the ID doesn't exist, show 404.
    if (!post) {
        notFound();
    }

    // 5. Authorization Guard: Check if the requester is the original author of the post.
    const isAuthor = session.user?.email === (post.author as unknown as Author).email;
    if (!isAuthor) {
        // If someone tries to edit another user's post, kick them back to the feed.
        redirect("/posts");
    }

    /**
     * Data Serialization: 
     * Converts the MongoDB object to a plain structure for clean RSC-to-Client component transmission.
     */
    const plainPost = JSON.parse(JSON.stringify(post));

    return (
        // Layout: Centered container focused on the editing task.
        <div className="container-max py-10 flex flex-col items-center">

            {/* Quick exit path back to the specific transmission being edited. */}
            <div className="w-full max-w-4xl mb-8">
                <Link href={`/posts/${postId}`} className="inline-flex items-center gap-2 text-[10px] font-mono font-bold text-slate-500 hover:text-blue-400 transition-colors uppercase tracking-[0.2em] group">
                    <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Transmission
                </Link>
            </div>

            {/* Editing Canvas: Displays the modification context and the active form. */}
            <div className="w-full max-w-4xl">
                <div className="mb-10">
                    <h1 className="text-4xl font-black text-white tracking-tighter uppercase flex items-center gap-3">
                        <Edit3 size={32} className="text-blue-500" />
                        MODIFY_TRANSMISSION
                    </h1>
                    <p className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-[0.3em] mt-2">
                        Updating Packet ID: {postId}
                    </p>
                </div>

                {/* 
                  PostForm: 
                  Pre-filled with existing 'post' data, allowing the user to update fields.
                */}
                <PostForm post={plainPost} />
            </div>
        </div>
    );
}
