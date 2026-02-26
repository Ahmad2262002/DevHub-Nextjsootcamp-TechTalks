/**
 * AuthLayout
 * 
 * A specialized layout wrapper for authentication-related pages (Login, etc.).
 * It provides a consistent visual environment with ambient background effects.
 */

export default function AuthLayout({
    children, // The login form or other auth-related content.
}: {
    children: React.ReactNode;
}) {
    return (
        // Main container: Ensures full height, dark background, and centers content.
        <div className="min-h-screen bg-[#020617] grid-bg relative overflow-hidden flex items-center justify-center">

            {/* Ambient Background Glow (Top-Left): Soft blue light effect */}
            <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

            {/* Ambient Background Glow (Bottom-Right): Soft indigo light effect */}
            <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none"></div>

            {/* Content Container: Positioned above the background glows */}
            <div className="relative z-10 w-full">
                {children}
            </div>
        </div>
    );
}
