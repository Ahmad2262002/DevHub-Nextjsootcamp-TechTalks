/**
 * TermsPage Component
 * 
 * Outlines the binding Terms of Service for DEV_HUB users, 
 * covering protocol acceptance, service stability, and IP rights.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/**
 * Metadata for the 'Terms' route.
 */
export const metadata: Metadata = {
    title: "Terms of Service",
    description: "Terms and conditions for using the DEV_HUB platform.",
};

export default function TermsPage() {
    return (
        // bound container for legal documentation.
        <div className="container-max py-16 max-w-4xl">

            {/* Quick exit link back to the main platform feed. */}
            <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-mono font-bold text-slate-500 hover:text-blue-400 transition-colors uppercase tracking-[0.2em] mb-8 group">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                Back to Home
            </Link>

            {/* Header: Title and last update timestamp. */}
            <div className="mb-10 border-b border-slate-800/50 pb-6">
                <h1 className="text-3xl font-black text-white tracking-tighter uppercase">TERMS_OF_SERVICE</h1>
                <p className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mt-2">LAST_UPDATED: 2026-02-24</p>
            </div>

            {/* Article: Legal segments using 'prose' styling. */}
            <article className="prose prose-invert prose-slate max-w-none">

                <h2 className="text-xl font-bold text-slate-200">1. Acceptance of Protocols</h2>
                <p className="text-slate-400 font-medium leading-relaxed">
                    By initializing a session on DEV_HUB and accessing our network, you agree to be bound by these Terms of Service. If you do not accept these parameters, you must terminate your session and halt usage of the platform immediately.
                </p>

                <h2 className="text-xl font-bold text-slate-200 mt-8">2. Acceptable Use Policy</h2>
                <p className="text-slate-400 font-medium leading-relaxed">
                    Users must not deploy malicious payloads, spam networks, or utilize automated botnets to scrape or flood the DEV_HUB infrastructure. Accounts found executing arbitrary harmful code against the platform will be permanently suspended.
                </p>

                <h2 className="text-xl font-bold text-slate-200 mt-8">3. Intellectual Property</h2>
                <p className="text-slate-400 font-medium leading-relaxed">
                    You retain all rights to the code snippets and configurations you transmit to DEV_HUB. However, by broadcasting on our open feed, you grant us royalty-free license to parse, index, and display your posts globally across our systems.
                </p>

                <h2 className="text-xl font-bold text-slate-200 mt-8">4. Service Stability Guarantee</h2>
                <p className="text-slate-400 font-medium leading-relaxed">
                    While we strive for high availability, DEV_HUB is provided &quot;as is&quot; and &quot;as available&quot;. We do not guarantee zero-downtime or complete immunity from catastrophic server failures. Always back up your critical code snippets locally.
                </p>
            </article>
        </div>
    );
}
