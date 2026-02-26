/**
 * @module models/Post
 * @description Mongoose schema and model for Community Posts.
 * Includes support for markdown content, tagging, view tracking, and nested comments.
 */

import { Schema, model, models } from "mongoose";

const PostSchema = new Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    content: { type: String, required: true },
    image: { type: String },
    tags: { type: [String], default: [] },
    views: { type: Number, default: 0 },
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
    likes: [{ type: Schema.Types.ObjectId, ref: "User", default: [] }],
    comments: [{
        author: { type: Schema.Types.ObjectId, ref: "User", required: true },
        content: { type: String, required: true },
        createdAt: { type: Date, default: Date.now }
    }],
}, { timestamps: true });

const Post = models.Post || model("Post", PostSchema);

export default Post;

