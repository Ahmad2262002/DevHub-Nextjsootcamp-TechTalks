/**
 * @component Navbar
 * @description The main navigation bar for authenticated users.
 * Features the brand logo, feed navigation, "New Post" trigger, and user profile/logout controls.
 */

import Link from "next/link";
import Image from "next/image";
import { auth } from "@/auth";
import { handleSignOut } from "@/actions/post.actions";

import React from "react";
import { Plus, LogOut, LayoutGrid } from "lucide-react";

export default async function Navbar() {
    const session = await auth();

    return (
        <nav className={`sticky top-0 z-50 w-full glass-panel border-b-white/5 border-b py-2 ${!session ? "hidden" : ""}`}>
            {session && (
                <div className="container-max flex h-14 items-center justify-between">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="size-20 flex items-center justify-center overflow-hidden group-hover:scale-110 transition-all duration-300">
                            <Image src="/favicon.ico" alt="Logo" width={80} height={80} className="w-full h-full object-contain drop-shadow-xl" />
                        </div>
                        <div>
                            <span className="text-lg font-black tracking-tighter text-white block leading-none">DEV_HUB</span>
                            <span className="text-[10px] font-mono text-blue-400/80 tracking-[0.2em] font-bold">DEVELOPER_NETWORK</span>
                        </div>
                    </Link>
                    <div className="flex gap-4 md:gap-8 items-center">
                        <Link href="/posts" className="flex items-center gap-2 text-[10px] md:text-sm font-semibold text-slate-400 hover:text-white transition-all group">
                            <LayoutGrid size={16} className="text-slate-500 group-hover:text-blue-400 transition-colors" />
                            <span className="hidden sm:inline">FEED</span>
                        </Link>
                        <Link href="/posts/new" className="inline-flex items-center gap-2 justify-center px-3 md:px-4 py-1.5 rounded-lg bg-blue-600 text-white text-[10px] md:text-xs font-black uppercase tracking-wider hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 active:scale-95">
                            <Plus size={14} />
                            <span className="hidden sm:inline">New Post</span>
                        </Link>
                    </div>

                    <div className="flex items-center gap-2 md:gap-4">
                        <Link href="/profile" className="hidden lg:block text-xs font-mono font-bold text-slate-400 hover:text-blue-400 transition-colors border-b border-transparent hover:border-blue-500/50 pb-0.5">
                            {session.user?.name?.toUpperCase().replace(/\s+/g, "_") || "ANONYMOUS"}
                        </Link>
                        <form action={handleSignOut}>

                            <button type="submit" className="group p-2 rounded-lg bg-slate-900/50 border border-slate-800 text-slate-400 hover:text-red-400 hover:border-red-500/20 hover:bg-red-500/5 transition-all">
                                <LogOut size={16} />
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </nav>
    );
}
