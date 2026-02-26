import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        await connectToDatabase();
        // Return latest 3 users, only public info
        const users = await User.find({})
            .select("name image username githubUrl createdAt")
            .sort({ createdAt: -1 })
            .limit(3);

        return NextResponse.json(users);
    } catch (error) {
        console.error("Failed to fetch users:", error);
        return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
    }
}
