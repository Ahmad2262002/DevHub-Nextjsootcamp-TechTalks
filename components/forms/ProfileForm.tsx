
"use client";

import { updateProfile } from "@/actions/profile.actions";
import { useActionState, useState, useRef, KeyboardEvent } from "react";
import Link from "next/link";
import { Upload, X, Check, Command, Plus } from "lucide-react";

// Predefined list of popular tech stacks for auto-completion
const POPULAR_SKILLS = [
    "JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Angular", "Svelte",
    "Node.js", "Express", "NestJS", "Python", "Django", "FastAPI", "Flask",
    "Java", "Spring Boot", "Kotlin", "C#", ".NET", "Go", "Rust", "C++",
    "PHP", "Laravel", "Symfony", "Ruby", "Ruby on Rails", "Swift", "iOS",
    "Android", "Flutter", "React Native", "Dart", "MongoDB", "PostgreSQL",
    "MySQL", "Redis", "GraphQL", "REST API", "Docker", "Kubernetes", "AWS",
    "Google Cloud", "Azure", "Vercel", "Firebase", "Supabase", "Tailwind CSS",
    "Sass", "Figma", "Jest", "Cypress", "Playwright", "Git", "GitHub Actions",
    "CI/CD", "Linux", "Nginx", "Postman", "Jira"
];

export default function ProfileForm({ user }: { user: { name?: string; image?: string; skills?: string[]; bio?: string; location?: string; websiteUrl?: string; githubUrl?: string } }) {
    const [state, action, isPending] = useActionState(updateProfile, null);
    const [avatarUrl, setAvatarUrl] = useState(user.image || "");
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Skills Autocomplete State
    const [skills, setSkills] = useState<string[]>(user.skills || []);
    const [skillInput, setSkillInput] = useState("");
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);

    // Handle typing in the skills input
    const handleSkillInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setSkillInput(val);

        if (val.trim() === "") {
            setSuggestions([]);
            setShowSuggestions(false);
            return;
        }

        const filtered = POPULAR_SKILLS.filter(
            skill => skill.toLowerCase().includes(val.toLowerCase()) && !skills.includes(skill)
        ).slice(0, 5); // Show top 5 matches

        setSuggestions(filtered);
        setShowSuggestions(filtered.length > 0);
        setSelectedIndex(0);
    };

    const addSkill = (skillToAdd: string) => {
        const trimmed = skillToAdd.trim();
        if (trimmed && !skills.includes(trimmed)) {
            setSkills([...skills, trimmed]);
        }
        setSkillInput("");
        setShowSuggestions(false);
    };

    const removeSkill = (skillToRemove: string) => {
        setSkills(skills.filter(s => s !== skillToRemove));
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (!showSuggestions) {
            if (e.key === 'Enter') {
                e.preventDefault();
                addSkill(skillInput);
            }
            return;
        }

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : prev));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => (prev > 0 ? prev - 1 : prev));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            addSkill(suggestions[selectedIndex]);
        } else if (e.key === 'Escape') {
            setShowSuggestions(false);
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Check file size (limit to ~2MB)
            if (file.size > 2 * 1024 * 1024) {
                alert("Image size should be less than 2MB");
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarUrl(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleClearImage = () => {
        setAvatarUrl("");
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    return (
        <form action={action} className="space-y-6 w-full glass-panel p-8 md:p-10 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 blur-3xl -mr-32 -mt-32 pointer-events-none"></div>

            <div className="relative z-10 space-y-8">
                {state?.error && (
                    <div className="p-3 rounded-md bg-red-900/50 border border-red-500/50 text-red-200 text-sm">
                        {state.error}
                    </div>
                )}
                {state?.success && (
                    <div className="p-3 rounded-md bg-green-900/50 border border-green-500/50 text-green-200 text-sm">
                        Profile updated successfully!
                    </div>
                )}
                <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-slate-800/50">
                    <div className="size-20 rounded-2xl bg-slate-900 border border-blue-500/20 flex items-center justify-center text-blue-500 text-3xl font-black shadow-lg shadow-blue-500/10 shrink-0 overflow-hidden relative">
                        {avatarUrl ? (
                            <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                        ) : (
                            user.name?.[0]
                        )}
                    </div>
                    <div className="flex-1 w-full space-y-2">
                        <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">
                            Avatar Image
                        </label>
                        <div className="flex items-center gap-3">
                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                ref={fileInputRef}
                                onChange={handleImageUpload}
                            />
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-bold transition-all border border-slate-700 hover:border-blue-500/50"
                            >
                                <Upload size={14} />
                                Upload_From_Device
                            </button>
                            {avatarUrl && avatarUrl !== user.image && (
                                <button
                                    type="button"
                                    onClick={handleClearImage}
                                    className="flex items-center gap-2 px-3 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg text-xs font-bold transition-all border border-red-500/20"
                                >
                                    <X size={14} />
                                    Cancel
                                </button>
                            )}
                        </div>
                        <input type="hidden" name="image" value={avatarUrl} />
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="name" className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-2 block">
                        Display Name <span className="text-blue-500">*</span>
                    </label>
                    <input
                        id="name"
                        type="text"
                        name="name"
                        defaultValue={user.name}
                        className="w-full bg-slate-900/80 border border-slate-800 text-slate-300 focus:border-blue-500 rounded-xl px-4 py-3 text-sm transition-all focus:ring-1 focus:ring-blue-500/50 outline-none font-medium"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="bio" className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-2 block">
                        Bio
                    </label>
                    <textarea
                        id="bio"
                        name="bio"
                        defaultValue={user.bio}
                        className="w-full min-h-[140px] bg-slate-900/80 border border-slate-800 text-slate-300 focus:border-blue-500 rounded-xl px-4 py-3 text-sm transition-all focus:ring-1 focus:ring-blue-500/50 outline-none font-medium resize-y"
                        placeholder="Tell the community about yourself..."
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="location" className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-2 block">
                            Location
                        </label>
                        <input
                            id="location"
                            type="text"
                            name="location"
                            defaultValue={user.location}
                            placeholder="e.g. San Francisco, CA"
                            className="w-full bg-slate-900/80 border border-slate-800 text-slate-300 focus:border-blue-500 rounded-xl px-4 py-3 text-sm transition-all focus:ring-1 focus:ring-blue-500/50 outline-none font-medium"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="websiteUrl" className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-2 block">
                            Website URL
                        </label>
                        <input
                            id="websiteUrl"
                            type="url"
                            name="websiteUrl"
                            defaultValue={user.websiteUrl}
                            placeholder="https://yourportfolio.com"
                            className="w-full bg-slate-900/80 border border-slate-800 text-slate-300 focus:border-blue-500 rounded-xl px-4 py-3 text-sm transition-all focus:ring-1 focus:ring-blue-500/50 outline-none font-medium"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="githubUrl" className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-2 block">
                        GitHub URL
                    </label>
                    <input
                        id="githubUrl"
                        type="url"
                        name="githubUrl"
                        defaultValue={user.githubUrl}
                        placeholder="https://github.com/username"
                        className="w-full bg-slate-900/80 border border-slate-800 text-slate-300 focus:border-blue-500 rounded-xl px-4 py-3 text-sm transition-all focus:ring-1 focus:ring-blue-500/50 outline-none font-medium cursor-not-allowed opacity-70"
                        readOnly
                    />
                    <p className="text-[10px] font-mono text-slate-600 font-bold uppercase mt-1">Auto-synced from Provider</p>
                </div>

                <div className="space-y-3 relative">
                    <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                        <Command size={12} className="text-blue-500" />
                        Tech Stack
                    </label>

                    {/* Selected Tags Display */}
                    {skills.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                            {skills.map(skill => (
                                <div key={skill} className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500/10 border border-blue-500/30 rounded-lg text-blue-400 text-xs font-bold font-mono">
                                    {skill}
                                    <button
                                        type="button"
                                        onClick={() => removeSkill(skill)}
                                        className="hover:text-red-400 hover:bg-red-500/20 rounded p-0.5 transition-colors"
                                    >
                                        <X size={12} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Autocomplete Input */}
                    <div className="relative">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={skillInput}
                                onChange={handleSkillInputChange}
                                onKeyDown={handleKeyDown}
                                onFocus={() => skillInput.trim() && setShowSuggestions(true)}
                                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)} // delay to allow clicks
                                placeholder="Type a technology (e.g. 'Next.js')"
                                className="flex-1 bg-slate-900/80 border border-slate-800 text-slate-300 focus:border-blue-500 rounded-xl px-4 py-3 text-sm transition-all focus:ring-1 focus:ring-blue-500/50 outline-none font-medium"
                                // Prevent form submission on enter
                                onKeyPress={e => { if (e.key === 'Enter') e.preventDefault(); }}
                            />
                            <button
                                type="button"
                                onClick={() => addSkill(skillInput)}
                                disabled={!skillInput.trim()}
                                className="px-4 bg-slate-800 text-white rounded-xl hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all border border-slate-700 hover:border-blue-500 flex items-center justify-center"
                            >
                                <Plus size={18} />
                            </button>
                        </div>

                        {/* Suggestions Dropdown */}
                        {showSuggestions && suggestions.length > 0 && (
                            <div className="absolute z-50 w-[calc(100%-60px)] mt-2 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl shadow-black/50 overflow-hidden divide-y divide-slate-800/50">
                                {suggestions.map((suggestion, index) => (
                                    <button
                                        key={suggestion}
                                        type="button"
                                        onMouseDown={(e) => {
                                            e.preventDefault(); // prevent blur
                                            addSkill(suggestion);
                                        }}
                                        className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors flex items-center justify-between ${index === selectedIndex
                                            ? 'bg-blue-600/10 text-blue-400 border-l-2 border-l-blue-500'
                                            : 'text-slate-300 hover:bg-slate-800 border-l-2 border-l-transparent'
                                            }`}
                                    >
                                        {suggestion}
                                        {index === selectedIndex && <Check size={14} />}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Hidden input to pass the final array to the Server Action */}
                        <input type="hidden" name="skills" value={skills.join(", ")} />
                    </div>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row items-center gap-4 border-t border-slate-800/50">
                    <button
                        type="submit"
                        disabled={isPending}
                        className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 active:scale-95 disabled:opacity-50 flex items-center justify-center"
                    >
                        {isPending ? "Syncing..." : "Update System"}
                    </button>
                    <Link
                        href="/profile"
                        className="w-full sm:w-auto px-8 py-3 bg-slate-900 text-slate-400 rounded-xl font-black text-xs uppercase tracking-widest hover:text-white border border-slate-800 hover:bg-slate-800 transition-all text-center"
                    >
                        Abort
                    </Link>
                </div>
            </div>
        </form>
    );
}
