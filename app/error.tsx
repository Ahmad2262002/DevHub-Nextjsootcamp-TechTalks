
"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import Link from "next/link";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--background)]">
            <div className="max-w-md w-full text-center">
                <div className="flex justify-center mb-8">
                    <div className="size-20 rounded-3xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-500">
                        <AlertTriangle size={40} />
                    </div>
                </div>
                <h1 className="text-4xl font-black text-white mb-2 tracking-tighter uppercase">Kernel_Panic</h1>
                <p className="text-red-500 font-mono font-bold text-xs tracking-[0.2em] uppercase mb-8">UNEXPECTED_EXCEPTION_DETECTED</p>
                <div className="dev-card p-6 mb-10 text-left border-red-900/50">
                    <p className="text-slate-400 text-sm font-medium leading-relaxed mb-4">
                        An unhandled interrupt has occurred in the main process thread. The current operation has been aborted to prevent further corruption.
                    </p>
                    <code className="block p-3 rounded bg-slate-950 text-red-400 text-[10px] font-mono whitespace-pre-wrap overflow-x-auto border border-red-500/10">
                        {error.message || "Unknown error interrupt"}
                    </code>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={reset}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 text-white text-xs font-black uppercase tracking-wider hover:bg-slate-700 transition-all border border-slate-700 active:scale-95"
                    >
                        <RotateCcw size={16} />
                        Retry Operation
                    </button>
                    <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white text-xs font-black uppercase tracking-wider hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20 active:scale-95">
                        <Home size={16} />
                        Return to Hub
                    </Link>
                </div>
            </div>
        </div>
    );
}
