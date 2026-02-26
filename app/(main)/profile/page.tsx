/**
 * ProfilePage Component
 * 
 * The private dashboard for the authenticated user.
 * It retrieves the user's full data block from MongoDB and renders their private resume view.
 */

import Link from "next/link";
import Image from "next/image";
import { auth } from "@/auth"; // Authentication helper.
import { connectToDatabase } from "@/lib/db"; // MongoDB connection utility.
import User from "@/models/User"; // Mongoose model for User records.
import { redirect } from "next/navigation"; // Next.js utility for server-side redirects.
import { ChevronLeft, Edit3, MapPin, Globe, Award, Terminal } from "lucide-react"; // Icons for UI elements.
import { Metadata } from "next";

/**
 * Metadata for the private 'Profile' dashboard.
 */
export const metadata: Metadata = {
    title: "My Profile",
    description: "View and manage your developer profile.",
};

/**
 * getUser: Data Fetching utility
 * Retrieves the full user record based on the email provided in the auth session.
 */
async function getUser(email: string) {
    await connectToDatabase();
    // Return a plain JS object (lean) for performance and RSC serialization.
    return User.findOne({ email }).lean();
}

/**
 * ProfilePage (Server Component)
 */
export default async function ProfilePage() {
    // 1. Session Retrieval: Determine if the requester is authenticated.
    const session = await auth();

    // 2. Security Guard: If no session email exists, redirect to the login gateway.
    if (!session?.user?.email) {
        redirect("/login");
    }

    // 3. Database Operation: Pull the full profile metadata.
    const user = await getUser(session.user.email);

    // Error Handling: If the session exists but no DB record is found.
    if (!user) {
        return (
            <div className="container-max py-20 text-center font-mono">
                <p className="text-red-500 font-bold">[ERROR] NODE_NOT_FOUND</p>
                <Link href="/" className="text-blue-500 hover:underline mt-4 block">RETURN_TO_BASE</Link>
            </div>
        );
    }

    return (
        // Main container for the profile bento layout.
        <div className="container-max py-10">

            {/* 4. Navigation Control: Breadcrumb back to the global hub. */}
            <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-mono font-bold text-slate-500 hover:text-blue-400 transition-colors uppercase tracking-[0.2em] mb-8 group">
                <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                RETURN_TO_BASE
            </Link>

            {/* 5. Action Header: Identity identifier and Edit trigger. */}
            <div className="flex flex-col md:flex-row items-start justify-between gap-6 mb-8">
                <h1 className="text-4xl font-black text-white tracking-tighter">
                    USER_PROFILE
                </h1>
                {/* Link to the profile editor route. */}
                <Link href="/profile/edit" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-black uppercase tracking-wider hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 active:scale-95">
                    <Edit3 size={14} />
                    Edit Resume
                </Link>
            </div>

            {/* 6. Identity Identity Card (Bento Style) */}
            <div className="dev-card p-0 mb-8 overflow-hidden">
                {/* Header within the card adding to the 'system' vibe. */}
                <div className="px-6 py-4 border-b border-slate-800 bg-slate-900/30 flex items-center gap-2">
                    <div className="size-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest">ENCRYPTED_DATA_BLOCK</span>
                </div>

                <div className="p-8">
                    {/* Top Section: Avatar and Core Identity (Name/Handle/Location). */}
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-10 pb-10 border-b border-slate-800/50">
                        {/* Avatar container with hover scaling. */}
                        <div className="size-32 rounded-3xl bg-slate-800 border-4 border-slate-900 shadow-2xl overflow-hidden group">
                            {user.image ? (
                                <div className="relative w-full h-full">
                                    <Image src={user.image as string} alt={user.name as string} fill unoptimized className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-4xl font-black text-slate-600">
                                    {(user.name as string)?.charAt(0)}
                                </div>
                            )}
                        </div>
                        {/* Name and Handle. */}
                        <div className="text-center md:text-left">
                            <h2 className="text-3xl font-black text-white mb-1 uppercase tracking-tight">{user.name}</h2>
                            <p className="text-blue-500 font-mono font-bold text-sm tracking-widest">@{user.username || "NODE_01"}</p>
                            {/* Metadata links (Location, Website). */}
                            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4 text-[11px] font-mono text-slate-500 font-bold uppercase tracking-wider">
                                <span className="flex items-center gap-1.5"><MapPin size={12} className="text-slate-600" /> {user.location || "REMOTE"}</span>
                                {user.websiteUrl && (
                                    <a href={user.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-blue-400">
                                        <Globe size={12} /> {user.websiteUrl.replace(/^https?:\/\//, '')}
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Bottom Grid: Bio and Skill Stack. */}
                    <div className="grid md:grid-cols-2 gap-10">
                        {/* Bio / Core Identity Column. */}
                        <div className="space-y-8">
                            <div>
                                <h3 className="flex items-center gap-2 text-xs font-black text-white uppercase tracking-[0.2em] mb-4">
                                    <Terminal size={14} className="text-blue-500" />
                                    CORE_BIO
                                </h3>
                                <p className="text-slate-400 leading-relaxed font-medium">
                                    {user.bio || "No data provided in the bio field. Update profile to add information."}
                                </p>
                            </div>
                        </div>

                        {/* Skill Stack Column. */}
                        <div>
                            <h3 className="flex items-center gap-2 text-xs font-black text-white uppercase tracking-[0.2em] mb-4">
                                <Award size={14} className="text-purple-500" />
                                SKILL_STACK
                            </h3>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {/* Map over the user's skill array to render interactive tags. */}
                                {user.skills && (user.skills as string[]).length > 0 ? (
                                    (user.skills as string[]).map((skill: string, index: number) => (
                                        <span key={index} className="px-3 py-1 bg-slate-800/50 border border-slate-700 text-[10px] font-bold text-slate-300 rounded-lg hover:border-blue-500/50 hover:text-white transition-all cursor-pointer uppercase">
                                            {skill}
                                        </span>
                                    ))
                                ) : (
                                    <p className="text-slate-600 font-mono italic text-xs tracking-tight">NULL_SKILLS_DETECTED</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
