import Link from "next/link";
import { Github, Twitter, Terminal, Cpu } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-white/5 bg-[#020617] py-16 mt-auto relative overflow-hidden">
            {/* Ambient Background layer */}
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/5 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="container-max flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
                {/* 1. System Branding: Core identity of the platform */}
                <div className="flex items-center gap-3">
                    <div className="size-10 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center shadow-2xl">
                        <Cpu className="text-blue-500 size-5" />
                    </div>
                    <div>
                        <span className="font-black text-white tracking-widest block uppercase text-sm leading-none">DEVHUB_SYSTEMS</span>
                        <span className="text-[10px] font-mono text-slate-500 font-bold">STABLE_RELEASE_V1.0</span>
                    </div>
                </div>

                {/* 2. Directory Links: Navigation to secondary system nodes */}
                <div className="flex flex-wrap justify-center gap-8 text-[11px] font-mono font-black text-slate-500 uppercase tracking-[0.2em]">
                    <Link href="/privacy" className="hover:text-blue-500 transition-colors">Privacy</Link>
                    <Link href="/terms" className="hover:text-blue-500 transition-colors">Terms_of_Service</Link>
                    <Link href="/conduct" className="hover:text-blue-500 transition-colors">Code_of_Conduct</Link>
                </div>

                {/* 3. External Relays: Social and repository links */}
                <div className="flex items-center gap-3">
                    <Link href="#" className="p-3 rounded-xl bg-white/5 border border-white/5 text-slate-500 hover:text-white hover:bg-white/10 transition-all">
                        <Github size={18} />
                    </Link>
                    <Link href="#" className="p-3 rounded-xl bg-white/5 border border-white/5 text-slate-500 hover:text-white hover:bg-white/10 transition-all">
                        <Twitter size={18} />
                    </Link>
                </div>
            </div>

            <div className="container-max mt-12 pt-8 border-t border-white/5 text-center">
                <p className="text-[10px] font-mono text-slate-600 font-bold uppercase tracking-widest">
                    © 2026 DEVHUB_COMMUNITY // BUILT_FOR_ENGINEERS
                </p>
            </div>
        </footer>
    );
}
