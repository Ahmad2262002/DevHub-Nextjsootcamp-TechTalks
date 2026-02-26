
import { Terminal } from "lucide-react";

export default function Loading() {
    return (
        <div className="container-max py-20 flex flex-col items-center justify-center">
            <div className="relative mb-8">
                <div className="size-16 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-500 animate-pulse">
                    <Terminal size={32} />
                </div>
                <div className="absolute inset-x-0 -bottom-1 h-0.5 bg-blue-500/20 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 animate-[loading_1.5s_ease-in-out_infinite]"></div>
                </div>
            </div>
            <p className="text-blue-500 font-mono font-bold text-[10px] tracking-[0.4em] uppercase animate-pulse">
                INITIALIZING_DATA_STREAM...
            </p>
        </div>
    );
}
