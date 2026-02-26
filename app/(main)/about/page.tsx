/**
 * AboutPage Component
 * 
 * A static informational page that summarizes the DEV_HUB mission and technology stack.
 */

import type { Metadata } from "next";
import { Terminal, ArrowLeft } from "lucide-react"; // Icons for branding and navigation.
import Link from "next/link";

/**
 * Metadata specifically for the 'About' route.
 */
export const metadata: Metadata = {
    title: "About Us",
    description: "Learn more about DEV_HUB and our mission for developers.",
};

export default function AboutPage() {
    return (
        // Bound container for readability on wide screens.
        <div className="container-max py-16 max-w-4xl">

            {/* Exit Link: Allows users to return to the root feed quickly. */}
            <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-mono font-bold text-slate-500 hover:text-blue-400 transition-colors uppercase tracking-[0.2em] mb-8 group">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                Back to Home
            </Link>

            {/* Brand Header: Combines a terminal icon with systemic typography. */}
            <div className="flex items-center gap-3 mb-8 border-b border-slate-800/50 pb-6">
                <div className="size-10 rounded-xl bg-blue-600/10 border border-blue-500/20 flex flex-col items-center justify-center text-blue-500">
                    <Terminal size={20} />
                </div>
                <div>
                    <h1 className="text-3xl font-black text-white tracking-tighter uppercase">ABOUT_DEVHUB</h1>
                    <p className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">SYSTEM_INITIALIZATION</p>
                </div>
            </div>

            {/* Informational Sections: Using Tailwind CSS Typography (prose) for clean article styling. */}
            <article className="prose prose-invert prose-slate max-w-none">

                <h2 className="text-xl font-bold text-slate-200">Our Mission</h2>
                <p className="text-slate-400 font-medium leading-relaxed">
                    DEV_HUB was engineered to be the ultimate aggregation point for developers. In an industry overwhelmed by noise, we sought to build a streamlined, highly performant platform where engineers can share knowledge, discover peers, and track trending technologies without distraction.
                </p>

                <h2 className="text-xl font-bold text-slate-200 mt-8">The Architecture</h2>
                <p className="text-slate-400 font-medium leading-relaxed">
                    Built natively on the bleeding edge. DEV_HUB runs on Next.js 15 App Router, utilizing React Server Components for zero-bundle-size static delivery and Server Actions for secure data mutations. Our data layer is powered by MongoDB, ensuring flexible and scalable document storage, while Auth.js handles strict organizational security and session management via GitHub OAuth.
                </p>

                <h2 className="text-xl font-bold text-slate-200 mt-8">Open Source Foundation</h2>
                <p className="text-slate-400 font-medium leading-relaxed">
                    We believe in the power of open collaboration. This platform is as much yours as it is ours. Connect with peers in the Developer Network, fork ideas off the Global Feed, and build the future of the web.
                </p>

                {/* System Status Mock Card: Adds to the overall 'Kernel/CLI' aesthetic of the app. */}
                <div className="mt-12 p-6 rounded-2xl bg-slate-900 border border-slate-800">
                    <p className="text-[11px] font-mono text-slate-500 leading-loose">
                        SYSTEM_STATUS: ONLINE<br />
                        FRAMEWORK: NEXTJS_15<br />
                        DATABASE: MONGODB_ATLAS<br />
                        UPTIME: 99.99%
                    </p>
                </div>
            </article>
        </div>
    );
}
