
import { connectToDatabase } from "@/lib/db";
import Post from "@/models/Post";
import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ postId: string, commentId: string }> }
) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const { postId, commentId } = await params;

    const post = await Post.findById(postId);
    if (!post) {
        return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    const comment = post.comments.id(commentId);
    if (!comment) {
        return NextResponse.json({ error: "Comment not found" }, { status: 404 });
    }

    // Check ownership: Either the comment author OR the post author can delete
    const isCommentOwner = comment.author.toString() === session.user.id;
    const isPostOwner = post.author.toString() === session.user.id;

    if (!isCommentOwner && !isPostOwner) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    comment.deleteOne();
    await post.save();

    return NextResponse.json({ success: true });
}
