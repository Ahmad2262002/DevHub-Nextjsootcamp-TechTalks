import { notFound } from "next/navigation";
import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import Link from "next/link";
import Image from "next/image";
import { Globe, Github, MapPin } from "lucide-react";

async function getDeveloper(username: string) {
    await connectToDatabase();
    return User.findOne({ username }).lean();
}

export default async function DeveloperProfilePage({ params }: { params: Promise<{ username: string }> }) {
    const { username } = await params;
    const user = await getDeveloper(username);

    if (!user) return notFound();

    return (
        <div className="container-max py-8">
            <div className="glass-panel p-8 rounded-xl border border-[var(--border)]">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div className="size-32 rounded-full bg-slate-800 flex items-center justify-center text-4xl font-bold text-slate-400 border-4 border-slate-700/50 shrink-0 overflow-hidden">
                        {user.image ? (
                            <div className="relative w-full h-full">
                                <Image src={user.image as string} alt={(user.name as string) || "Developer"} fill unoptimized className="object-cover rounded-full" />
                            </div>
                        ) : (
                            (user.name as string)?.charAt(0)
                        )}
                    </div>

                    <div className="flex-1 min-w-0">
                        <h1 className="text-3xl font-bold text-[var(--foreground)]">{user.name}</h1>
                        <p className="text-lg text-[var(--muted-foreground)] mb-4">@{user.username}</p>

                        <div className="prose prose-invert max-w-none mb-6">
                            <p className="text-slate-300 whitespace-pre-wrap">{user.bio || "No bio provided."}</p>
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm text-[var(--muted-foreground)] mb-6">
                            {user.location && (
                                <div className="flex items-center gap-1.5">
                                    <MapPin size={16} />
                                    <span>{user.location}</span>
                                </div>
                            )}
                            {user.websiteUrl && (
                                <a href={user.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-blue-400 transition-colors">
                                    <Globe size={16} />
                                    <span>Website</span>
                                </a>
                            )}
                            {user.githubUrl && (
                                <a href={user.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
                                    <Github size={16} />
                                    <span>GitHub</span>
                                </a>
                            )}
                        </div>

                        {user.skills && user.skills.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {user.skills.map((skill: string, idx: number) => (
                                    <span key={idx} className="px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
