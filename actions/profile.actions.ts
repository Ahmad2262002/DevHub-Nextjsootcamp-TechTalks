/**
 * @module actions/profile
 * @description Server-side logic for user profile management.
 * Handles metadata updates (bio, skills, links) and ensures UI consistency through cache revalidation.
 */

"use server";

import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { revalidatePath } from "next/cache";
import { ActionState } from "./post.actions";

export async function updateProfile(prevState: ActionState, formData: FormData): Promise<ActionState> {
  try {
    // 1. Authentication Handshake
    const session = await auth();
    if (!session?.user?.email) return { error: "Not authenticated" };

    await connectToDatabase();

    // 2. Data Aggregation: Collect all editable profile fields
    const name = formData.get("name") as string;
    const username = formData.get("username") as string;
    const bio = formData.get("bio") as string;
    const location = formData.get("location") as string;
    const websiteUrl = formData.get("websiteUrl") as string;
    const githubUrl = formData.get("githubUrl") as string;
    const image = formData.get("image") as string;

    // Handle skills transformation from comma-separated string
    const skillsRaw = formData.get("skills") as string;
    const skills = skillsRaw ? skillsRaw.split(",").map(s => s.trim()).filter(Boolean) : [];

    // 3. Persistence: Update the User document in MongoDB
    const updatedUser = await User.findOneAndUpdate(
      { email: session.user.email },
      { name, username, bio, location, websiteUrl, githubUrl, skills, image },
      { new: true }
    );

    if (!updatedUser) return { error: "User not found" };

    // 4. Cache Purge: Ensure the profile view reflects the new metadata immediately
    revalidatePath("/profile");
    revalidatePath(`/developers/${updatedUser.username}`); // Revalidate public profile
    return { success: true };

  } catch (error) {
    console.error("Failed to update profile:", error);
    return { error: "Failed to update profile" };
  }
}
