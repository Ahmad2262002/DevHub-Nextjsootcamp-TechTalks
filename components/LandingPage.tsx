/**
 * @component LandingPage
 * @description The entry point for unauthenticated visitors.
 * Showcases the platform's value proposition using modern UI patterns like Bento grids and terminal simulations.
 */

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code2, Terminal, Zap, Shield, Globe, Cpu, Users, GitBranch, Layers, Sparkles } from "lucide-react";

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-screen bg-[var(--background)] overflow-x-hidden">
            {/* Hero Section - The primary attention-grabbing area */}
            <section className="relative pt-32 pb-40 overflow-hidden">
                {/* 1. Background Effects: Tech Grid and Ambient Glows */}
                {/* Visual texture layered behind content */}
                <div className="absolute inset-0 grid-bg opacity-[0.15] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_90%)]"></div>

                {/* Ambient Glows */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 blur-[120px] rounded-full opacity-30 pointer-events-none animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-600/10 blur-[100px] rounded-full opacity-20 pointer-events-none animate-float"></div>

                <div className="container-max relative z-10 text-center animate-in fade-in slide-in-from-bottom-8 duration-1000 px-4">
                    {/* 2. Brand Identity: Logo with floating animation */}
                    <div className="flex justify-center mb-10">
                        <div className="size-24 flex items-center justify-center overflow-hidden animate-float">
                            <Image src="/favicon.ico" alt="Logo" width={96} height={96} className="w-full h-full object-contain drop-shadow-2xl" />
                        </div>
                    </div>
                    {/* 3. Social Proof / Status Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-8 hover:bg-blue-500/20 transition-all cursor-default">
                        <span className="flex size-1.5 rounded-full bg-blue-500"></span>
                        A GLOBAL NETWORK OF PASSIONATE DEVELOPERS
                    </div>

                    {/* 4. Core Headlines: Mission Statement */}
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-8 leading-[0.9]">
                        BUILT BY Developers. <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-b from-blue-400 to-indigo-600 glow-text italic">
                            FOR Developers.
                        </span>
                    </h1>

                    <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
                        Connect, share your story, and build the future of software
                        with a vibrant community of like-minded creators.
                    </p>

                    {/* 5. Primary Call to Action */}
                    <div className="flex items-center justify-center gap-4 flex-col sm:flex-row">
                        <Link href="/login" className="w-full sm:w-auto inline-flex items-center justify-center h-14 px-10 rounded-xl bg-blue-600 text-white font-bold text-lg hover:bg-blue-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-[0_0_40px_-10px_rgba(37,99,235,0.5)]">
                            Join the Community
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Terminal Preview Section - Demonstrates developer familiarity */}
            <section className="pb-32 container-max relative">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/50 backdrop-blur-sm overflow-hidden shadow-2xl animate-in zoom-in-95 duration-1000 delay-300">
                    {/* Terminal Window Header (System Controls) */}
                    <div className="flex items-center gap-1.5 px-4 py-3 border-b border-slate-800 bg-slate-900/50">
                        <div className="size-3 rounded-full bg-red-500/20 border border-red-500/40"></div>
                        <div className="size-3 rounded-full bg-amber-500/20 border border-amber-500/40"></div>
                        <div className="size-3 rounded-full bg-emerald-500/20 border border-emerald-500/40"></div>
                        <div className="ml-4 text-[10px] font-mono text-slate-500 uppercase tracking-widest">system_terminal.exe</div>
                    </div>
                    {/* Simulated CLI output */}
                    <div className="p-6 font-mono text-sm sm:text-base leading-relaxed">
                        <div className="flex gap-3">
                            <span className="text-emerald-500">➜</span>
                            <span className="text-blue-400">~</span>
                            <span className="text-white">git clone https://github.com/devhub/init.git</span>
                        </div>
                        <div className="mt-2 text-slate-500">
                            [INFO] Fetching repository data...<br />
                            [INFO] Setting up local environment...<br />
                            [SUCCESS] Project ready at <span className="underline decoration-blue-500/50 underline-offset-4">./dev-community</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bento Grid Features */}
            <section className="py-32 relative border-t border-slate-900">
                <div className="container-max">
                    <div className="mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Built for Programmers, Powered by <span className="text-blue-500 italic">Code</span></h2>
                        <p className="text-xl text-slate-400 max-w-2xl">Connect with a system that understands your creative process.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
                        {/* Large Card */}
                        <div className="md:col-span-2 md:row-span-2 dev-card p-10 flex flex-col justify-between group">
                            <div className="size-16 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform">
                                <Layers size={32} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-4">Real-time Peer Collaboration</h3>
                                <p className="text-slate-400 leading-relaxed text-lg">
                                    Connect directly with other developers to share snippets, solve bugs together, and learn from a global engineering community.
                                </p>
                            </div>
                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Sparkles size={120} />
                            </div>
                        </div>

                        {/* Wide Card */}
                        <div className="md:col-span-2 dev-card p-8 flex items-center gap-6 group">
                            <div className="size-14 shrink-0 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                                <Zap size={28} />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-white mb-1">Interactive Feed</h4>
                                <p className="text-slate-400 text-sm">Discover trending projects and interesting discussions.</p>
                            </div>
                        </div>

                        <div className="dev-card p-8 group flex flex-col justify-between">
                            <div className="size-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/20 mb-4">
                                <Shield size={24} />
                            </div>
                            <h4 className="font-bold text-white">Verified Authors</h4>
                        </div>

                        <div className="dev-card p-8 group flex flex-col justify-between">
                            <div className="size-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20 mb-4">
                                <GitBranch size={24} />
                            </div>
                            <h4 className="font-bold text-white">Markdown Support</h4>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-40 relative">
                <div className="container-max">
                    <div className="glass-panel p-16 md:p-24 rounded-[32px] text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-indigo-600/20"></div>
                        <div className="relative z-10">
                            <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">JOIN THE HUB.</h2>
                            <p className="text-xl text-slate-300 mb-12 max-w-xl mx-auto font-medium">
                                Ready to join a community built for the curious and the creative?
                            </p>
                            <Link href="/login" className="inline-flex items-center gap-3 text-white font-black bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 px-10 py-5 rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-2xl">
                                <Sparkles size={24} className="text-blue-400" />
                                <span>Start Your Journey</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
