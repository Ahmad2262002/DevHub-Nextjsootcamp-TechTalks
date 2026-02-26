import { connectToDatabase } from "@/lib/db";
import Post from "@/models/Post";
import User from "@/models/User";
import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function GET() {
    await connectToDatabase();
    const posts = await Post.find({})
        .populate("author", "name image username githubUrl")
        .populate("comments.author", "name image username")
        .sort({ createdAt: -1 });
    return NextResponse.json(posts);
}

export async function POST(req: Request) {
    const session = await auth();
    if (!session?.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const body = await req.json();
    const post = await Post.create({
        ...body,
        author: session.user.id,
    });

    return NextResponse.json(post, { status: 201 });
}
