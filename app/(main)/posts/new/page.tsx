/**
 * NewPostPage Component
 * 
 * The gateway for broadcasting new content to the community.
 * It ensures the user is authenticated before exposing the PostForm.
 */

import PostForm from "@/components/forms/PostForm"; // Client component handling input and validation.
import { auth } from "@/auth"; // Authentication session helper.
import { redirect } from "next/navigation"; // Server-side redirect utility.
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react"; // UI Icons.

/**
 * Metadata for the 'Create Post' route.
 */
export const metadata: Metadata = {
    title: "New Transmission",
    description: "Create and share a new code transmission.",
};

/**
 * NewPostPage (Server Component)
 */
export default async function NewPostPage() {
    // 1. Session Retrieval: Verify if the user is authorized to perform this action.
    const session = await auth();

    // 2. Security Guard: If no valid session exists, redirect to login.
    if (!session) {
        redirect("/login");
    }

    return (
        // Main centered layout container for the creation interface.
        <div className="container-max py-10 flex flex-col items-center">

            {/* Navigation: Quick return button to the community feed. */}
            <div className="w-full max-w-4xl mb-8">
                <Link href="/posts" className="inline-flex items-center gap-2 text-[10px] font-mono font-bold text-slate-500 hover:text-blue-400 transition-colors uppercase tracking-[0.2em] group">
                    <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Feed
                </Link>
            </div>

            {/* Creation Surface: Identity header and the actual input form. */}
            <div className="w-full max-w-4xl">
                <div className="mb-10">
                    <h1 className="text-4xl font-black text-white tracking-tighter uppercase flex items-center gap-3">
                        <Send size={32} className="text-blue-500" />
                        BROADCAST_SIGNAL
                    </h1>
                    <p className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-[0.3em] mt-2">
                        Target: Global Platform Feed
                    </p>
                </div>

                {/* 
                   PostForm (Client Component):
                   Takes care of the draft state, tag processing, and submission pulses.
                */}
                <PostForm />
            </div>
        </div>
    );
}
