import { connectToDatabase } from "./db";
import User from "../models/User";
import Post from "../models/Post";
import mongoose from "mongoose";

async function test() {
    try {
        console.log("Connecting to database...");
        await connectToDatabase();
        console.log("Connected!");

        // Create a test user
        const testEmail = `test-${Date.now()}@example.com`;
        console.log(`Creating test user: ${testEmail}`);
        const user = await User.create({
            email: testEmail,
            name: "Test Developer",
            username: `testdev-${Date.now()}`,
            bio: "I am a test developer",
            skills: ["TypeScript", "MongoDB"],
            githubUrl: "https://github.com/testdev",
        });
        console.log("User created:", user._id);

        // Create a test post
        console.log("Creating test post...");
        const post = await Post.create({
            title: "How to build a community",
            slug: `how-to-build-a-community-${Date.now()}`,
            content: "This is a test post content.",
            author: user._id,
            tags: ["tutorial", "community"],
        });
        console.log("Post created:", post._id);

        // Verify relationship
        const foundPost = await Post.findById(post._id).populate("author");
        console.log("Found post with author:", foundPost?.author.name);

        // Cleanup (optional, but good for testing)
        // await Post.deleteOne({ _id: post._id });
        // await User.deleteOne({ _id: user._id });

        console.log("Test completed successfully!");
    } catch (error) {
        console.error("Test failed:", error);
    } finally {
        await mongoose.disconnect();
    }
}

test();
