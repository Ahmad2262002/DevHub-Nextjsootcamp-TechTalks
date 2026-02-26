
import { connectToDatabase } from "@/lib/db";
import Post from "@/models/Post";
import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function GET(req: Request, { params }: { params: Promise<{ postId: string }> }) {
    await connectToDatabase();
    const { postId } = await params;
    const post = await Post.findById(postId)
        .populate("author", "name image username githubUrl")
        .populate("comments.author", "name image username");
    if (!post) {
        return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }
    return NextResponse.json(post);
}

export async function PUT(req: Request, { params }: { params: Promise<{ postId: string }> }) {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectToDatabase();
    const { postId } = await params;
    const post = await Post.findById(postId);

    if (!post) return NextResponse.json({ error: "not found" }, { status: 404 });
    if (post.author.toString() !== session.user.id) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    Object.assign(post, body);
    await post.save();

    return NextResponse.json(post);
}

export async function DELETE(req: Request, { params }: { params: Promise<{ postId: string }> }) {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectToDatabase();
    const { postId } = await params;
    const post = await Post.findById(postId);

    if (!post) return NextResponse.json({ error: "not found" }, { status: 404 });
    if (post.author.toString() !== session.user.id) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await post.deleteOne();

    return NextResponse.json({ success: true });
}
