
/**
 * DeveloperProfilePage Component
 * 
 * A dynamic route that renders a public profile view for any user on the platform.
 * It uses the 'username' URL parameter to fetch the corresponding user record.
 */

import { connectToDatabase } from "@/lib/db"; // Internal helper to establish database connection.
import User from "@/models/User"; // Mongoose model for User documents.
import { notFound } from "next/navigation"; // Next.js utility to trigger a 404 page.
import Link from "next/link";
import Image from "next/image";
import { MapPin, Globe, Award, Terminal, ArrowLeft } from "lucide-react"; // UI Icons.
import type { Metadata } from "next";

/**
 * Props Definition: Expects dynamic params from the URL.
 */
interface Props {
    params: Promise<{ username: string }>;
}

/**
 * generateMetadata: Dynamic SEO Generation
 * Queries the database to return a page title/description specific to the user being viewed.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { username } = await params;
    await connectToDatabase();
    const user = await User.findOne({ username });

    return {
        // Fallback title if user's display name is missing.
        title: user?.name ? `${user.name} (@${user.username})` : "Developer Profile",
        description: user?.bio || `Developer profile for @${username}`,
    };
}

/**
 * DeveloperProfilePage (Server Component)
 */
export default async function DeveloperProfilePage({ params }: Props) {
    // 1. Parameter Extraction: Retrieve the username handle from the URL slug.
    const { username } = await params;

    // 2. Database Operation: Connect and query for the specific user record.
    await connectToDatabase();
    const user = await User.findOne({ username }).lean();

    // 3. Validation: If no user exists with this handle, halt execution and show 404.
    if (!user) {
        notFound();
    }

    return (
        // Main structural container.
        <div className="container-max py-10">

            {/* Navigation: Quick return button to the primary community hub. */}
            <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-mono font-bold text-slate-500 hover:text-blue-400 transition-colors uppercase tracking-[0.2em] mb-8 group">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                Back to Hub
            </Link>

            {/* Profile Visibility Card: Bento style layout for developer identity. */}
            <div className="dev-card p-0 overflow-hidden">

                {/* Visual indicator of a synchronized data connection. */}
                <div className="px-6 py-4 border-b border-slate-800 bg-slate-900/30 flex items-center gap-2">
                    <div className="size-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest">DEVELOPER_PROFILE::SYNCHRONIZED</span>
                </div>

                <div className="p-8">
                    {/* ID Header: Avatar, Name, Handle, and Metrics. */}
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-10 pb-10 border-b border-slate-800/50">
                        {/* Rounded container for profile image. */}
                        <div className="size-32 rounded-3xl bg-slate-800 border-4 border-slate-900 shadow-2xl overflow-hidden group">
                            {user.image ? (
                                <div className="relative w-full h-full">
                                    <Image src={user.image as string} alt={(user.name as string) || "Developer"} fill unoptimized className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                            ) : (
                                // Default icon fallback if image isn't provided.
                                <div className="w-full h-full flex items-center justify-center text-4xl font-black text-slate-600">
                                    {(user.name as string)?.charAt(0)}
                                </div>
                            )}
                        </div>
                        {/* Identity metadata. */}
                        <div className="text-center md:text-left">
                            <h2 className="text-3xl font-black text-white mb-1 uppercase tracking-tight">{user.name}</h2>
                            <p className="text-blue-500 font-mono font-bold text-sm tracking-widest">@{user.username || "NODE_01"}</p>
                            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4 text-[11px] font-mono text-slate-500 font-bold uppercase tracking-wider">
                                {/* Location and Social/Web Links. */}
                                <span className="flex items-center gap-1.5"><MapPin size={12} className="text-slate-600" /> {user.location || "REMOTE"}</span>
                                {user.websiteUrl && (
                                    <a href={user.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-blue-400">
                                        <Globe size={12} /> {user.websiteUrl.replace(/^https?:\/\//, '')}
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Information Grid: Bio and Technical Stacks. */}
                    <div className="grid md:grid-cols-2 gap-10">
                        {/* Bio Column. */}
                        <div className="space-y-8">
                            <div>
                                <h3 className="flex items-center gap-2 text-xs font-black text-white uppercase tracking-[0.2em] mb-4">
                                    <Terminal size={14} className="text-blue-500" />
                                    CORE_BIO
                                </h3>
                                <p className="text-slate-400 leading-relaxed font-medium text-sm">
                                    {user.bio || "No data provided in the bio field."}
                                </p>
                            </div>
                        </div>

                        {/* Stacks Column (Skills). */}
                        <div>
                            <h3 className="flex items-center gap-2 text-xs font-black text-white uppercase tracking-[0.2em] mb-4">
                                <Award size={14} className="text-purple-500" />
                                SKILL_STACK
                            </h3>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {/* Dynamically generate tags for each skill listed in the user's data. */}
                                {user.skills && (user.skills as string[]).length > 0 ? (
                                    (user.skills as string[]).map((skill: string, index: number) => (
                                        <span key={index} className="px-3 py-1 bg-slate-800/50 border border-slate-700 text-[10px] font-bold text-slate-300 rounded-lg hover:border-blue-500/50 hover:text-white transition-all cursor-pointer uppercase">
                                            {skill}
                                        </span>
                                    ))
                                ) : (
                                    // Placeholder if no skills are defined yet.
                                    <p className="text-slate-600 font-mono italic text-[10px] tracking-tight">NULL_SKILLS_DETECTED</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
