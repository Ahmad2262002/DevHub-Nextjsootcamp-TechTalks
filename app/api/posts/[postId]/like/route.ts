
import { connectToDatabase } from "@/lib/db";
import Post from "@/models/Post";
import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function POST(req: Request, { params }: { params: Promise<{ postId: string }> }) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const { postId } = await params;

    const post = await Post.findById(postId);
    if (!post) {
        return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    const userId = session.user.id;
    const hasLiked = post.likes.includes(userId);

    if (hasLiked) {
        // Unlike
        post.likes = post.likes.filter((id: string | { _id: string }) => id.toString() !== userId);
    } else {
        // Like
        post.likes.push(userId);
    }

    await post.save();

    return NextResponse.json({
        success: true,
        likesCount: post.likes.length,
        hasLiked: !hasLiked
    });
}
