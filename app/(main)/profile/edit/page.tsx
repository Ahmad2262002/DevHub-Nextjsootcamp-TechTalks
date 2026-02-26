/**
 * EditProfilePage Component
 * 
 * Provides the interface for users to update their identity parameters (Name, Bio, Skills, etc.).
 * It performs a security check to ensure only authenticated users can access the form.
 */

import ProfileForm from "@/components/forms/ProfileForm"; // Client-side form component for profile updates.
import { auth } from "@/auth"; // Authentication session helper.
import { connectToDatabase } from "@/lib/db"; // MongoDB cluster connection.
import User from "@/models/User"; // User document model.
import { redirect } from "next/navigation"; // Server-side navigation utility.
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react"; // Navigation icon.

/**
 * Metadata for the 'Edit Profile' route.
 */
export const metadata: Metadata = {
    title: "Edit Profile",
    description: "Update your developer profile details and skills.",
};

/**
 * getUser: Data Retrieval helper
 * Fetches the user record based on the provided email address.
 */
async function getUser(email: string) {
    await connectToDatabase();
    // Return lean object for performance.
    return User.findOne({ email }).lean();
}

/**
 * EditProfilePage (Server Component)
 */
export default async function EditProfilePage() {
    // 1. Session Retrieval: Verify identity before rendering the sensitive form.
    const session = await auth();

    // 2. Security Guard: If no valid session is found, boot to the login portal.
    if (!session?.user?.email) {
        redirect("/login");
    }

    // 3. Database Operation: Pull existing user parameters to pre-fill the form.
    const user = await getUser(session.user.email);

    // Fallback error handling.
    if (!user) {
        return <div className="text-red-500 font-mono text-center py-20">[ERROR] USER_RECORD_NOT_INITIALIZED</div>;
    }

    /**
     * Data Serialization: 
     * Convert the Mongoose 'lean' object into a true POJO (Plain Old JavaScript Object) 
     * to eliminate serialization warnings when passing data from Server -> Client components.
     */
    const plainUser = JSON.parse(JSON.stringify(user));

    return (
        // Main centered layout container.
        <div className="container-max py-12 flex flex-col items-center">

            {/* Back Navigation Bar: Exit path back to the private profile view. */}
            <div className="w-full max-w-2xl mb-8">
                <Link href="/profile" className="inline-flex items-center gap-2 text-[10px] font-mono font-bold text-slate-500 hover:text-blue-400 transition-colors uppercase tracking-[0.2em] group">
                    <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Profile
                </Link>
            </div>

            {/* Config Area: Renders the identity header and the complex ProfileForm. */}
            <div className="w-full max-w-2xl">
                <div className="text-center mb-8">
                    <h1 className="text-3xl md:text-4xl font-black text-white tracking-tighter uppercase">
                        EDIT_PARAMETERS
                    </h1>
                    <p className="text-[10px] font-mono font-bold text-blue-500 uppercase tracking-[0.2em] mt-2">
                        Profile Configuration
                    </p>
                </div>
                {/* 
                   The ProfileForm (Client Component):
                   Handles real-time validation and the server action for saving changes.
                */}
                <ProfileForm user={plainUser} />
            </div>
        </div>
    );
}
