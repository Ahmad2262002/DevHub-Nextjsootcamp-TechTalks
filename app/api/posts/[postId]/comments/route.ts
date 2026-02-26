
import { connectToDatabase } from "@/lib/db";
import Post from "@/models/Post";
import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function POST(req: Request, { params }: { params: Promise<{ postId: string }> }) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { content } = await req.json();
    if (!content || content.trim() === "") {
        return NextResponse.json({ error: "Comment content is required" }, { status: 400 });
    }

    await connectToDatabase();
    const { postId } = await params;

    const post = await Post.findById(postId);
    if (!post) {
        return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    post.comments.push({
        author: session.user.id,
        content: content.trim()
    });

    await post.save();

    // Populate the newly added comment's author for the UI
    const updatedPost = await Post.findById(postId).populate("comments.author", "name image username");

    return NextResponse.json({
        success: true,
        comments: updatedPost.comments
    });
}
