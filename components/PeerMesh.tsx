"use client";

import { useState, useEffect } from "react";
import { Users } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface UserNode {
    _id: string;
    name: string;
    username: string;
    image?: string;
}

export default function PeerMesh() {
    const [users, setUsers] = useState<UserNode[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch("/api/users");
                if (res.ok) {
                    const data = await res.json();
                    setUsers(data);
                }
            } catch (err) {
                console.error("Failed to fetch users", err);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    return (
        <div className="dev-card p-6">
            <div className="flex items-center gap-2 mb-6">
                <Users size={18} className="text-emerald-500" />
                <h3 className="font-black text-xs uppercase tracking-[0.2em] text-white">PEER_MESH</h3>
            </div>

            {loading ? (
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="animate-pulse flex items-center gap-4">
                            <div className="size-10 rounded-xl bg-slate-800 border border-white/5"></div>
                            <div className="flex-1 space-y-2">
                                <div className="h-3 bg-slate-800 rounded w-3/4"></div>
                                <div className="h-2 bg-slate-800 rounded w-1/2"></div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="space-y-5">
                    {users.length > 0 ? (
                        users.map((user) => (
                            <div key={user._id} className="flex items-center gap-4 group">
                                <div className="size-10 rounded-xl bg-slate-800 border border-white/5 flex items-center justify-center overflow-hidden">
                                    {user.image ? (
                                        <div className="relative w-full h-full">
                                            <Image src={user.image} alt={user.name} fill unoptimized className="object-cover" />
                                        </div>
                                    ) : (
                                        <span className="text-slate-500 font-mono text-xs">
                                            {user.name.charAt(0).toUpperCase()}
                                        </span>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <Link
                                        href={`/profile/${user.username}`}
                                        className="text-sm font-black text-white truncate hover:text-blue-400 cursor-pointer transition-colors uppercase tracking-tight block"
                                    >
                                        {user.name}
                                    </Link>
                                    <p className="text-[10px] font-mono text-slate-500 truncate uppercase">
                                        @{user.username || "NODE_UNDEF"}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-[10px] font-mono text-slate-600 italic">OFFLINE_NODES</p>
                    )}
                </div>
            )}
        </div>
    );
}
