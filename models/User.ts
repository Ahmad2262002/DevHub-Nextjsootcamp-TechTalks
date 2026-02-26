/**
 * @module models/User
 * @description Mongoose schema and model for User entities.
 * Supports GitHub OAuth identity and extended profile metadata like skills, bio, and social links.
 */

import { Schema, model, models } from "mongoose";

const UserSchema = new Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: false }, // Optional for OAuth
    name: { type: String, required: true },
    image: { type: String },
    username: { type: String, unique: true, sparse: true },
    bio: { type: String },
    skills: { type: [String], default: [] },
    githubUrl: { type: String },
    websiteUrl: { type: String },
    location: { type: String },
}, { timestamps: true });

const User = models.User || model("User", UserSchema);

export default User;
