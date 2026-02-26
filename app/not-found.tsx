
import Link from "next/link";
import { Terminal, Home } from "lucide-react";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--background)]">
            <div className="max-w-md w-full text-center">
                <div className="flex justify-center mb-8">
                    <div className="size-20 rounded-3xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                        <Terminal size={40} />
                    </div>
                </div>
                <h1 className="text-6xl font-black text-white mb-2 tracking-tighter">404</h1>
                <p className="text-blue-500 font-mono font-bold text-sm tracking-[0.3em] uppercase mb-8">NODE_NOT_FOUND</p>
                <div className="dev-card p-6 mb-10 text-left">
                    <p className="text-slate-400 text-sm font-medium leading-relaxed">
                        The resource you are attempting to access has been de-indexed or moved to a restricted sector. Verify the coordinates and try again.
                    </p>
                </div>
                <Link href="/" className="inline-flex items-center gap-3 px-8 py-3 rounded-xl bg-blue-600 text-white text-xs font-black uppercase tracking-wider hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20 active:scale-95">
                    <Home size={16} />
                    Return to Base Hub
                </Link>
            </div>
        </div>
    );
}
