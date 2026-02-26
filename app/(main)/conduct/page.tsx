/**
 * ConductPage Component
 * 
 * Displays the platform's Code of Conduct guidelines to ensure a healthy peer-to-peer 
 * execution environment during knowledge sharing sessions.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/**
 * Metadata for the 'Conduct' route.
 */
export const metadata: Metadata = {
    title: "Code of Conduct",
    description: "Guidelines for behaving in the DEV_HUB community.",
};

export default function ConductPage() {
    return (
        // centered container for legal/policy documentation.
        <div className="container-max py-16 max-w-4xl">

            {/* Quick exit link to return to the hub hub. */}
            <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-mono font-bold text-slate-500 hover:text-blue-400 transition-colors uppercase tracking-[0.2em] mb-8 group">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                Back to Home
            </Link>

            {/* Header section with stylized headings. */}
            <div className="mb-10 border-b border-slate-800/50 pb-6">
                <h1 className="text-3xl font-black text-white tracking-tighter uppercase">CODE_OF_CONDUCT</h1>
                <p className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mt-2">COMMUNITY_GUIDELINES</p>
            </div>

            {/* Content area: documented using Tailwind 'prose' for standardized typography. */}
            <article className="prose prose-invert prose-slate max-w-none">
                <p className="text-slate-400 font-medium leading-relaxed mb-8">
                    DEV_HUB is dedicated to providing a harassment-free experience for everyone, regardless of skill level, programming language preference, operating system, or background. We do not tolerate harassment of network participants in any form.
                </p>

                <h2 className="text-xl font-bold text-slate-200">Our Standards</h2>
                <p className="text-slate-400 font-medium leading-relaxed">
                    Examples of behavior that contributes to creating a positive execution environment include:
                </p>
                {/* Use semantic unordered lists for standard points. */}
                <ul className="text-slate-400 font-medium leading-relaxed list-disc pl-6 space-y-2 mb-8">
                    <li>Using welcoming and inclusive language (&quot;RTFM&quot; is not an acceptable response).</li>
                    <li>Being respectful of differing viewpoints and architectural decisions.</li>
                    <li>Gracefully accepting constructive code reviews.</li>
                    <li>Focusing on what is best for the overall software engineering ecosystem.</li>
                </ul>

                <h2 className="text-xl font-bold text-slate-200 mt-8">Unacceptable Behavior</h2>
                <p className="text-slate-400 font-medium leading-relaxed">
                    Examples of unacceptable behavior include:
                </p>
                <ul className="text-slate-400 font-medium leading-relaxed list-disc pl-6 space-y-2 mb-8">
                    <li>Language disparaging frameworks or the developers who use them (e.g. extreme language debates).</li>
                    <li>Public or private harassment under the guise of &quot;technical feedback&quot;.</li>
                    <li>Publishing others&apos; private information or proprietary code without explicit permission.</li>
                    <li>Unethical behavior that compromises community safety or project integrity.</li>
                </ul>

                <h2 className="text-xl font-bold text-slate-200 mt-8">Enforcement</h2>
                <p className="text-slate-400 font-medium leading-relaxed">
                    System administrators reserve the right to prune, modify, or reject comments, commits, code, and other contributions that are not aligned to this Code of Conduct, or to ban temporarily or permanently any contributor for other behaviors that they deem inappropriate, threatening, offensive, or harmful.
                </p>
            </article>
        </div>
    );
}
