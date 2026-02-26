import Link from "next/link";
import TrendingPosts from "./TrendingPosts";
import PeerMesh from "./PeerMesh";

export default function Sidebar() {
    return (
        <div className="space-y-6 hidden lg:block w-80 shrink-0">
            {/* 1. Trending Intelligence: Surfaces high-engagement content */}
            <TrendingPosts />

            {/* 2. Peer Mesh: Displays connected developers for social discovery */}
            <PeerMesh />

            {/* Footer Links */}
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-[10px] font-mono font-bold text-slate-600 px-2 uppercase tracking-widest">
                <Link href="/about" className="hover:text-blue-500 transition-colors">About</Link>
                <Link href="/privacy" className="hover:text-blue-500 transition-colors">Privacy</Link>
                <Link href="/terms" className="hover:text-blue-500 transition-colors">Terms</Link>
                <span className="ml-auto opacity-50">© 2026 DEVHUB.CORP</span>
            </div>
        </div>
    );
}
