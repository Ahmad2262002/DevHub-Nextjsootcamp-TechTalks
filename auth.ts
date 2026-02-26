/**
 * @module auth
 * @description Configuration for Auth.js (NextAuth v5).
 * Handles GitHub OAuth authentication and user synchronization with the MongoDB database.
 */

import NextAuth from "next-auth"
import GitHub from "next-auth/providers/github"
import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [GitHub],
  secret: process.env.AUTH_SECRET,
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "github") {
        await connectToDatabase();

        const existingUser = await User.findOne({ email: user.email });

        if (!existingUser) {
          const profileObj = profile as { login?: string };
          const username = profileObj?.login || user.email?.split('@')[0];

          await User.create({
            email: user.email,
            name: user.name,
            image: user.image,
            username: username?.toLowerCase() || "anonymous",
          });
        }
      }
      return true;
    },
    async session({ session }) {
      await connectToDatabase();
      const dbUser = await User.findOne({ email: session.user.email });
      if (dbUser) {
        session.user.id = dbUser._id.toString();
      }
      return session;
    },
  },
})