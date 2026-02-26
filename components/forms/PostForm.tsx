"use client";

import Link from "next/link";
import { createPost, updatePost, deletePost, type ActionState } from "@/actions/post.actions";

import { useActionState, useState, useEffect } from "react";
import {
    Terminal,
    Image as ImageIcon,
    Sparkles,
    Loader2,
    AlertCircle,
    Wand2,
    Type,
    Link as LinkIcon,
    FileText,
    Eye,
    Layout,
    CheckCircle2,
    X,
    Search,
    MousePointer2,
    RefreshCw,
    ArrowLeft,
    Trash2 as DeleteIcon
} from "lucide-react";

// Curated pool of high-quality professional & technical Unsplash photos for reliability
const CURATED_IDS = [
    "photo-1498050108023-c5249f4df085", // Technical Workspace
    "photo-1461749280684-dccba630e2f6", // Code on Screen
    "photo-1504639725590-34d0984388bd", // Coding/Design
    "photo-1531403009284-440f080d1e12", // Workstation
    "photo-1555066931-4365d14bab8c", // Development
    "photo-1581291518064-9ed211236595", // Architecture/Dev
    "photo-1454165833222-387084534827", // Professional Office
    "photo-1522202176988-66273c2fd55f", // Collaboration
    "photo-1517245386807-bb43f82c33c4", // Strategy Session
    "photo-1497366216548-37526070297c", // Minimal Workspace
    "photo-1486312338219-ce68d2c6f44d", // Remote Work
    "photo-1552664730-d307ca884978"  // Team Lead
];

// Reusable Image Component with smooth loading
function ExperienceImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    return (
        <div className={`relative overflow-hidden bg-slate-900/50 ${className}`}>
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900 animate-pulse">
                    <Loader2 size={24} className="animate-spin text-blue-500/50" />
                </div>
            )}
            <img
                src={src}
                alt={alt}
                className={`w-full h-full object-cover transition-all duration-1000 ${isLoading ? 'scale-110 blur-xl opacity-0' : 'scale-100 blur-0 opacity-100'}`}
                onLoad={() => setIsLoading(false)}
                onError={() => {
                    setHasError(true);
                    setIsLoading(false);
                }}
            />
            {hasError && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 p-4 text-center">
                    <AlertCircle size={20} className="text-red-500 mb-2" />
                    <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Visual Load Failed</p>
                </div>
            )}
        </div>
    );
}

export default function PostForm({ post }: { post?: { _id: string; title: string; slug: string; content: string; image?: string; tags?: string[] } }) {
    // 1. Context: Determine if we are in "Create" or "Edit" mode
    const isEditing = !!post;

    // 2. Action State: Integrated Next.js action handler for form submission
    const [state, action, isPending] = useActionState<ActionState, FormData>(
        isEditing ? updatePost : createPost,
        null
    );

    // 3. Local Form State: Controls the interactive preview and controlled inputs
    const [imageUrl, setImageUrl] = useState(post?.image || "");
    const [title, setTitle] = useState(post?.title || "");
    const [slug, setSlug] = useState(post?.slug || "");
    const [content, setContent] = useState(post?.content || "");
    const [isSlugManual, setIsSlugManual] = useState(isEditing);
    const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");
    const [isDeleting, setIsDeleting] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
    }, []);

    // Image Picker State
    const [showPicker, setShowPicker] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [isSearching, setIsSearching] = useState(false);
    const [searchResults, setSearchResults] = useState<string[]>([]);

    // Real-time Slug Generation
    const generatedSlug = !isSlugManual && title
        ? title
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s_-]+/g, '-')
            .replace(/^-+|-+$/g, '')
        : slug;

    /**
     * Feature: handleSearchImages
     * 4. Orchestrates the visual selection experience.
     * Uses a curated pool of professional photography to maintain the "Experience" branding.
     */
    const handleSearchImages = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        setIsSearching(true);
        setShowPicker(true);

        // Selecting high-quality IDs from our curated pool
        const shuffled = [...CURATED_IDS].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 9);

        const results = selected.map(id =>
            `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80&w=800`
        );

        // Simulated delay for premium UX feel
        setTimeout(() => {
            setSearchResults(results);
            setIsSearching(false);
        }, 800);
    };

    const selectImage = (url: string) => {
        setImageUrl(url);
        setShowPicker(false);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] py-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="w-full max-w-4xl space-y-8">
                {/* BACK BUTTON */}
                <div className="flex justify-start">
                    <Link
                        href="/posts"
                        className="group flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/40 border border-slate-800 text-[10px] font-bold text-slate-400 hover:text-blue-400 hover:border-blue-500/30 transition-all"
                    >
                        <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Dashboard
                    </Link>
                </div>

                {/* DELETE BUTTON (Only in Edit Mode) */}
                {isEditing && (
                    <div className="flex justify-end -mb-12">
                        <button
                            type="button"
                            onClick={async () => {
                                if (window.confirm("Are you sure you want to delete this experience log? This action cannot be undone.")) {
                                    setIsDeleting(true);
                                    try {
                                        await deletePost(post._id.toString());
                                    } catch (error) {
                                        console.error("Delete failed:", error);
                                        setIsDeleting(false);
                                    }
                                }
                            }}
                            disabled={isDeleting}
                            className="group flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-[10px] font-bold text-red-400 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all disabled:opacity-50"
                        >
                            {isDeleting ? (
                                <Loader2 size={12} className="animate-spin" />
                            ) : (
                                <DeleteIcon size={12} className="group-hover:scale-110 transition-transform" />
                            )}
                            {isDeleting ? "Deleting..." : "Delete Experience"}
                        </button>
                    </div>
                )}

                {/* Humanized Header - Experience Themed */}
                <div className="text-center space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-2">
                        <Sparkles size={10} className="animate-pulse" />
                        Professional Portfolio
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic">
                        {isEditing ? "Modify Your Experience" : "Log Your Experience"}
                    </h1>
                    <p className="text-slate-500 font-medium text-sm max-w-md mx-auto">
                        Document your career journey and showcase your technical milestones.
                    </p>
                </div>

                {/* Tab Switcher */}
                <div className="flex items-center justify-center gap-4 mb-4">
                    <button
                        onClick={() => setActiveTab("edit")}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === "edit" ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20 px-6" : "bg-slate-900/50 text-slate-500 hover:text-slate-300 border border-slate-800"}`}
                    >
                        <Layout size={14} />
                        Experience Entry
                    </button>
                    <button
                        onClick={() => setActiveTab("preview")}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === "preview" ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20 px-6" : "bg-slate-900/50 text-slate-500 hover:text-slate-300 border border-slate-800"}`}
                    >
                        <Eye size={14} />
                        Final Review
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-8">
                    {activeTab === "edit" ? (
                        <div className="relative">
                            <form action={action} className="dev-card p-4 md:p-8 space-y-6 relative overflow-visible group">
                                {/* Decorative background element */}
                                <div className="absolute -top-24 -left-24 size-48 bg-blue-600/5 blur-3xl pointer-events-none"></div>

                                {state?.error && (
                                    <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold flex items-center gap-3 animate-in fade-in zoom-in duration-300">
                                        <AlertCircle size={16} />
                                        <span>SYSTEM_ALERT: {state.error}</span>
                                    </div>
                                )}

                                {isEditing && <input type="hidden" name="postId" value={post._id.toString()} />}

                                <div className="space-y-2">
                                    <div className="flex justify-between items-end">
                                        <label htmlFor="title" className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                            <Type size={12} className="text-blue-500" />
                                            Experience Title
                                        </label>
                                        <span className={`text-[9px] font-mono ${title.length > 90 ? 'text-red-500' : 'text-slate-600'}`}>
                                            {title.length}/100
                                        </span>
                                    </div>
                                    <input
                                        id="title"
                                        type="text"
                                        name="title"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value.slice(0, 100))}
                                        placeholder="e.g. Senior Frontend Engineer at Vercel"
                                        className="dev-input text-lg font-bold"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="slug" className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                            <LinkIcon size={12} className="text-blue-400" />
                                            Experience Type
                                        </label>
                                        <input
                                            id="slug"
                                            type="text"
                                            name="slug"
                                            value={generatedSlug}
                                            onChange={(e) => {
                                                setSlug(e.target.value);
                                                setIsSlugManual(true);
                                            }}
                                            placeholder="internship-2024"
                                            className="dev-input font-mono text-xs opacity-70 focus:opacity-100"
                                        />
                                    </div>

                                    {/* VISUAL IMAGE SELECTION BLOCK */}
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <ImageIcon size={12} className="text-blue-500" />
                                                Visual Identity
                                            </div>
                                        </label>

                                        {!imageUrl ? (
                                            <button
                                                type="button"
                                                onClick={() => handleSearchImages()}
                                                disabled={!title}
                                                className="w-full h-[180px] flex flex-col items-center justify-center gap-3 p-4 border-2 border-dashed border-slate-800 rounded-xl hover:border-blue-500/50 hover:bg-blue-600/5 transition-all group/picker disabled:opacity-30 disabled:cursor-not-allowed"
                                            >
                                                <div className="size-10 rounded-full bg-slate-900 flex items-center justify-center border border-slate-800 group-hover/picker:scale-110 transition-transform">
                                                    <Wand2 size={18} className="text-blue-500" />
                                                </div>
                                                <div className="text-center">
                                                    <p className="text-xs font-bold text-slate-300">Choose Cover Image</p>
                                                    <p className="text-[9px] text-slate-600 uppercase tracking-widest mt-1">Select from curated pool</p>
                                                </div>
                                            </button>
                                        ) : (
                                            <div className="relative group/selected aspect-[3/2] h-[180px] mx-auto md:w-full rounded-xl overflow-hidden border border-slate-800 shadow-xl">
                                                <ExperienceImage src={imageUrl} alt="Selected Identity" />

                                                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/selected:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleSearchImages()}
                                                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-lg shadow-blue-600/20 active:scale-95 transition-all"
                                                    >
                                                        <RefreshCw size={12} />
                                                        Change Look
                                                    </button>
                                                </div>
                                                <div className="absolute top-2 right-2 flex gap-1">
                                                    <div className="bg-blue-600/80 backdrop-blur rounded p-1 shadow-lg">
                                                        <CheckCircle2 size={10} className="text-white" />
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                        {/* Hidden input to keep form submission working as before */}
                                        <input type="hidden" name="image" value={imageUrl} />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between items-end">
                                        <label htmlFor="content" className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                            <FileText size={12} className="text-blue-500" />
                                            Experience Description
                                        </label>
                                        <span className="text-[9px] font-mono text-slate-600">
                                            {content.length} characters
                                        </span>
                                    </div>
                                    <textarea
                                        id="content"
                                        name="content"
                                        value={content}
                                        onChange={(e) => setContent(e.target.value)}
                                        placeholder="Describe your role, responsibilities, and achievements at this organization..."
                                        className="dev-input min-h-[200px] resize-none leading-relaxed"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="tags" className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                        <Type size={12} className="text-blue-500" />
                                        Tags
                                        <span className="text-slate-700 font-normal normal-case tracking-normal">(comma-separated)</span>
                                    </label>
                                    <input
                                        id="tags"
                                        type="text"
                                        name="tags"
                                        defaultValue={post?.tags?.join(", ") || ""}
                                        placeholder="e.g. React, TypeScript, Node.js"
                                        className="dev-input font-mono text-xs"
                                    />
                                </div>

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        disabled={isPending}
                                        className="dev-button w-full flex items-center justify-center gap-3 py-4 text-xs uppercase tracking-[0.2em] font-black shadow-[0_0_20px_rgba(37,99,235,0.2)] hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all duration-500"
                                    >
                                        {isPending ? (
                                            <>
                                                <Loader2 size={18} className="animate-spin text-blue-200" />
                                                {isEditing ? "Updating Experience..." : "Logging Experience..."}
                                            </>
                                        ) : (
                                            <>
                                                <CheckCircle2 size={18} />
                                                {isEditing ? "Update Experience" : "Publish Experience"}
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>

                            {/* POWERFUL IMAGE PICKER MODAL */}
                            {showPicker && (
                                <div className="absolute inset-0 z-50 flex flex-col p-4 bg-slate-950/95 backdrop-blur-2xl rounded-xl border border-blue-500/30 animate-in fade-in zoom-in duration-300">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="space-y-1">
                                            <h3 className="text-lg font-black text-white italic tracking-tight uppercase flex items-center gap-2">
                                                <Sparkles className="text-blue-500 size-4" />
                                                Visual Selector
                                            </h3>
                                            <p className="text-[10px] text-slate-500 font-mono uppercase tracking-[0.2em]">Choose your experience identity</p>
                                        </div>
                                        <button
                                            onClick={() => setShowPicker(false)}
                                            className="size-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 hover:text-white hover:border-slate-500 transition-all"
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>

                                    <form onSubmit={handleSearchImages} className="relative mb-6">
                                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 size-4" />
                                        <input
                                            type="text"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            placeholder="Filter professional keywords..."
                                            className="dev-input pl-12 bg-slate-900/50"
                                            autoFocus
                                        />
                                    </form>

                                    <div className="flex-1 overflow-y-auto scrollbar-hide pb-6">
                                        {isSearching ? (
                                            <div className="h-full flex flex-col items-center justify-center gap-4 py-12">
                                                <Loader2 className="animate-spin text-blue-500 size-10" />
                                                <p className="text-[10px] font-mono text-blue-400 animate-pulse tracking-[0.3em]">FETCHING_EXPERIENCE_ASSETS...</p>
                                            </div>
                                        ) : (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-1">
                                                {searchResults.map((url, i) => (
                                                    <button
                                                        key={`${url}-${i}`}
                                                        type="button"
                                                        onClick={() => selectImage(url)}
                                                        className="relative aspect-[3/2] rounded-lg overflow-hidden border border-slate-800 group/item hover:border-blue-500/50 transition-all hover:scale-[1.02] active:scale-95"
                                                    >
                                                        <ExperienceImage src={url} alt={`Option ${i}`} />
                                                        <div className="absolute inset-0 bg-blue-600/0 group-hover/item:bg-blue-600/10 transition-colors pointer-events-none"></div>
                                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/item:opacity-100 transition-opacity">
                                                            <div className="size-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-xl shadow-blue-500/20">
                                                                <MousePointer2 size={14} />
                                                            </div>
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="mt-4 pt-4 border-t border-slate-800/50 text-center">
                                        <p className="text-[9px] font-mono text-slate-600 uppercase tracking-widest text-blue-500/80 italic font-black">Powered by Curated Unsplash Assets</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        /* Powerful Live Preview - Experience Themed */
                        <div className="space-y-6 animate-in fade-in zoom-in duration-500">
                            <div className="dev-card p-0 flex flex-col max-w-2xl mx-auto shadow-2xl shadow-blue-500/10">
                                <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-slate-900/30">
                                    <div className="flex items-center gap-1.5">
                                        <div className="size-2 rounded-full bg-blue-500 animate-pulse"></div>
                                        <span className="text-[10px] font-mono text-blue-500 font-bold tracking-widest uppercase">
                                            EXPERIENCE_DRAFT::MODE
                                        </span>
                                    </div>
                                    <span className="text-[10px] font-mono text-slate-600 font-bold uppercase">
                                        DATED: {mounted ? new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : "--- --, ----"}
                                    </span>
                                </div>

                                <div className="p-8 flex flex-col">
                                    <div className="flex items-center gap-2 mb-6">
                                        <div className="size-8 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                                            <Terminal size={14} />
                                        </div>
                                        <span className="text-xs font-black text-slate-400 uppercase tracking-tighter">
                                            Log_Origin: Current_User
                                        </span>
                                    </div>

                                    <div className="mb-2">
                                        <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-mono uppercase tracking-widest">
                                            {slug || "EXPERIENCE_TYPE"}
                                        </span>
                                    </div>

                                    <h2 className="text-3xl font-black text-white leading-tight mb-6 tracking-tight italic">
                                        {title || "Future Experience Title"}
                                    </h2>

                                    {imageUrl && (
                                        <ExperienceImage src={imageUrl} alt="Final Preview" className="mb-6 rounded-xl aspect-video border border-slate-800" />
                                    )}

                                    <div className="space-y-2 mb-8">
                                        <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">Executive Summary:</div>
                                        <p className="text-slate-400 text-base leading-relaxed font-medium whitespace-pre-wrap">
                                            {content || "The details of your professional milestone will be cataloged here. Use this space to highlight your impact and learned competencies..."}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between pt-6 border-t border-slate-800/50">
                                        <div className="flex items-center gap-6 text-slate-600">
                                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                                                <Sparkles size={14} className="text-blue-500" />
                                                Endorsements
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                                                <ImageIcon size={14} className="text-blue-500" />
                                                Portfolio_HD
                                            </div>
                                        </div>
                                        <div className="text-[10px] font-mono text-slate-700 bg-slate-900/50 px-3 py-1 rounded-full border border-slate-800 uppercase tracking-[0.2em]">
                                            VERIFIED_ENTRY
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="text-center">
                                <p className="text-slate-500 text-[10px] font-mono uppercase tracking-[0.4em]">Audit the entry for professional standards</p>
                                <button
                                    onClick={() => setActiveTab("edit")}
                                    className="mt-4 text-blue-400 hover:text-blue-300 text-xs font-bold uppercase tracking-widest flex items-center gap-2 mx-auto transition-colors px-6"
                                >
                                    <Layout size={12} />
                                    Edit Experience Log
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
