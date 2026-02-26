/**
 * MainLayout Component
 * 
 * A protected layout wrapper used for authenticated portions of the application.
 * It ensures the persistent navigation bar (Navbar) is provided to all child pages.
 */

import Navbar from "@/components/Navbar"; // Import the primary site-wide navigation component.

export default async function MainLayout({
    children, // The page content (Feed, Profile, Posts, etc.) being rendered.
}: {
    children: React.ReactNode;
}) {
    // Root container for the authenticated area. 
    // Uses flexbox to push the main content to fill the screen if needed.
    return (
        <>
            {/* 1. Global Navigation: The sticky/fixed header used for app discovery. */}
            <Navbar />

            {/* 2. Main Viewport: The dynamic content area where individual feature pages reside. */}
            <main className="flex-1 w-full flex flex-col items-center">
                {children}
            </main>
        </>
    );
}
