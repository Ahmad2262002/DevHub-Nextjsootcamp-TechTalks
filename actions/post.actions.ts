/**
 * @module actions/post
 * @description Server-side logic for post lifecycle management.
 * Includes validation via Zod, persistence via Mongoose, and cache management via revalidatePath.
 */

"use server";

import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import Post from "@/models/Post";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { interface_CommentObject } from "@/components/PostCard";

export type ActionState = {
    error?: string;
    success?: boolean;
} | null;


const PostSchema = z.object({
    title: z.string().min(5, "Title must be at least 5 characters").max(100),
    content: z.string().min(10, "Content must be at least 10 characters"),
    slug: z.string().optional(),
    image: z.string().url("Invalid image URL").optional().or(z.literal("")),
    tags: z.string().optional(),
});

export async function createPost(prevState: ActionState, formData: FormData): Promise<ActionState> {
    try {
        // 1. Initial Handshake: Establish DB connection and verify identity
        await connectToDatabase();
        const user = await auth();

        // 2. Security Guard: Prevent anonymous database writes
        if (!user) {
            redirect("/login");
        }

        // 3. Payload Extraction: Collect raw data from the multi-part form
        const rawData = {
            title: formData.get("title") as string,
            content: formData.get("content") as string,
            slug: formData.get("slug") as string,
            image: formData.get("image") as string,
            tags: formData.get("tags") as string,
        };

        // 4. Integrity Validation: Enforce strict schema rules using Zod
        const validatedData = PostSchema.parse(rawData);

        // 5. Slug Processing: Generate a URL-friendly identifier if not manually specified
        let slug = validatedData.slug;
        if (!slug || slug.trim() === "") {
            slug = validatedData.title
                .toLowerCase()
                .replace(/[^\w\s-]/g, '')
                .replace(/[\s_-]+/g, '-')
                .replace(/^-+|-+$/g, '');
        }

        // 6. Data Transformation: Convert comma-separated string into a clean array
        const tags = validatedData.tags
            ? validatedData.tags.split(",").map((t) => t.trim()).filter(Boolean)
            : [];

        // 7. Persistence: Create the new record in MongoDB
        await Post.create({
            title: validatedData.title,
            slug,
            content: validatedData.content,
            image: validatedData.image,
            tags,
            author: user.user?.id,
        });

        // 8. Cache Invalidation: Force Next.js to purge stale data from the feed
        revalidatePath("/posts");
    } catch (error) {
        if (error instanceof z.ZodError) {
            return { error: error.issues[0].message };
        }
        console.error("Error creating post:", error);
        return { error: "Failed to create post. Please try again." };
    }

    redirect("/posts");
}


export async function updatePost(prevState: ActionState, formData: FormData): Promise<ActionState> {
    try {
        // 1. Identity & Auth verification
        const session = await auth();
        if (!session?.user) return { error: "Unauthorized" };

        await connectToDatabase();
        const postId = formData.get("postId") as string;
        if (!postId) return { error: "Post ID is required" };

        // 2. Integrity Check: Ensure post exists
        const post = await Post.findById(postId);
        if (!post) return { error: "Post not found" };

        // 3. Authority Validation: Critical security step - only the author can modify content
        if (post.author.toString() !== session.user.id) {
            return { error: "Forbidden: You don't own this post" };
        }

        const rawData = {
            title: formData.get("title") as string,
            content: formData.get("content") as string,
            slug: formData.get("slug") as string,
            image: formData.get("image") as string,
            tags: formData.get("tags") as string,
        };

        const validatedData = PostSchema.parse(rawData);

        const tags = validatedData.tags
            ? validatedData.tags.split(",").map((t) => t.trim()).filter(Boolean)
            : [];

        await Post.findByIdAndUpdate(postId, {
            title: validatedData.title,
            slug: validatedData.slug,
            content: validatedData.content,
            image: validatedData.image,
            tags,
        });
        revalidatePath("/posts");
        revalidatePath(`/posts/${postId}`);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return { error: error.issues[0].message };
        }
        console.error("Error updating post:", error);
        return { error: "Failed to update post.", success: false };
    }

    redirect("/posts");
}

export async function deletePost(postId: string) {
    try {
        const session = await auth();
        if (!session?.user) throw new Error("Unauthorized");

        await connectToDatabase();
        const post = await Post.findById(postId);
        if (!post) throw new Error("Post not found");

        if (post.author.toString() !== session.user.id) {
            throw new Error("Forbidden: You don't own this post");
        }

        await Post.findByIdAndDelete(postId);
        revalidatePath("/posts");
    } catch (error) {
        console.error("Error deleting post:", error);
        throw error;
    }

    redirect("/posts");
}

export async function handleSignOut() {
    const { signOut } = await import("@/auth");
    await signOut({ redirectTo: "/login" });
}
