/**
 * PrivacyPage Component
 * 
 * Provides the platform's Privacy Policy, detailing data collection boundaries 
 * and user autonomy over their personal data packets.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/**
 * Metadata for the 'Privacy' route.
 */
export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "How DEV_HUB handles and protects your data.",
};

export default function PrivacyPage() {
    return (
        // Layout container for legal documentation.
        <div className="container-max py-16 max-w-4xl">

            {/* Navigation: Exit point back to the main application hub. */}
            <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-mono font-bold text-slate-500 hover:text-blue-400 transition-colors uppercase tracking-[0.2em] mb-8 group">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                Back to Home
            </Link>

            {/* Header: Displays the policy title and last update timestamp. */}
            <div className="mb-10 border-b border-slate-800/50 pb-6">
                <h1 className="text-3xl font-black text-white tracking-tighter uppercase">PRIVACY_POLICY</h1>
                <p className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mt-2">LAST_UPDATED: 2026-02-24</p>
            </div>

            {/* Article Body: Formatted using Tailwind 'prose' for readability. */}
            <article className="prose prose-invert prose-slate max-w-none">

                <h2 className="text-xl font-bold text-slate-200">1. Data Collection Initialization</h2>
                <p className="text-slate-400 font-medium leading-relaxed">
                    When you authenticate with DEV_HUB via GitHub OAuth, we only request read-only access to your public profile parameters (Name, Email, Image, Username, GitHub URL). We do not request repository write access or organization secrets.
                </p>

                <h2 className="text-xl font-bold text-slate-200 mt-8">2. Telemetry and Usage</h2>
                <p className="text-slate-400 font-medium leading-relaxed">
                    We track platform usage through anonymized data points to improve system performance. Public interactions, such as creating posts, liking transmissions, and leaving comments, are permanently written to our database and attributed to your unique User ID.
                </p>

                <h2 className="text-xl font-bold text-slate-200 mt-8">3. Data Retention and Deletion (Right to be Forgotten)</h2>
                <p className="text-slate-400 font-medium leading-relaxed">
                    You maintain full autonomy over your data packet. Deleting an account or a specific post immediately executes a hard delete (`$delete`) operation across our database clusters. Data does not persist in hidden soft-delete states.
                </p>

                <h2 className="text-xl font-bold text-slate-200 mt-8">4. Zero Third-Party Tracking</h2>
                <p className="text-slate-400 font-medium leading-relaxed">
                    DEV_HUB utilizes zero third-party advertising cookies or tracking pixels. Your data remains strictly within our domain boundaries.
                </p>
            </article>
        </div>
    );
}
