/**
 * HomePage Component
 * 
 * The main application entry point. This component is cross-functional:
 * - For Guests: It renders the LandingPage and Footer.
 * - For Members: It fetches content from the database and renders the community feed.
 */

import PostCard from "@/components/PostCard";
import Sidebar from "@/components/Sidebar";
import FeedArea from "@/components/FeedArea";
import LandingPage from "@/components/LandingPage";
import Footer from "@/components/Footer";
import { auth } from "@/auth"; // Auth.js helper for session management.
import { connectToDatabase } from "@/lib/db"; // Internal library to establish MongoDB connection.
import Post from "@/models/Post"; // Mongoose model for 'Post' documents.
import User from "@/models/User"; // Mongoose model for 'User' documents (used implicitly for population).
import { Metadata } from "next";

// Define default metadata for the home page.
export const metadata: Metadata = {
    title: "Home",
    description: "Welcome to DEV_HUB - The ultimate Developer Community Platform.",
};

/**
 * Server-Side Data Fetching: getPosts
 * Executes on the server to retrieve the community feed from MongoDB.
 */
async function getPosts() {
    try {
        // 1. Establish a persistent connection to the database clusters.
        await connectToDatabase();

        // 2. Query the 'Post' collection:
        const posts = await Post.find({})
            // Deep populate 'author' to get profile images and usernames.
            .populate("author", "name image username githubUrl")
            // Populate nested 'author' within the comments array.
            .populate("comments.author", "name image username")
            // Sort by creation date (newest first).
            .sort({ createdAt: -1 })
            // Use 'lean()' to improve performance by returning plain JS objects instead of Mongoose documents.
            .lean();

        // 3. Serialize data for the client component. 
        // Next.js requires plain serializable objects for Server Components -> Client Components.
        return JSON.parse(JSON.stringify(posts));
    } catch (error) {
        console.error("Failed to fetch posts:", error);
        return []; // Return an empty array to prevent application crashes on DB failures.
    }
}

/**
 * HomePage (Server Component)
 */
export default async function HomePage() {
    // 1. Check for an active user session.
    const session = await auth();

    /**
     * CONDITIONAL RENDERING: Unauthenticated View
     * If no session exists, present the viral "Billboard" landing page.
     */
    if (!session) {
        return (
            <>
                <LandingPage />
                <Footer />
            </>
        );
    }

    /**
     * PROTECTED VIEW: Community Dashboard
     * Executed only for logged-in users.
     */
    // 2. Fetch the latest community transmissions.
    const posts = await getPosts();

    return (
        // Wrapper for the main centered layout.
        <div className="container-max py-8">
            <div className="flex gap-8">
                {/* 
                   Dynamic Feed Area: 
                   Handles client-side filtering and real-time UI updates (likes/comments).
                */}
                <FeedArea initialPosts={posts} currentUserId={session?.user?.id} />

                {/* 
                   Discovery Sidebar: 
                   Secondary information panel (trending posts, suggested developers, etc.).
                */}
                <Sidebar />
            </div>
        </div>
    );
}


