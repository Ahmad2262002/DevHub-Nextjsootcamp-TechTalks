/**
 * LoginPage Component
 * 
 * Serves as the authentication gateway for DEV_HUB.
 * It uses Auth.js to handle GitHub OAuth redirects and presents a themed UI.
 */

import { signIn } from "@/auth"; // Server-side function to initiate the OAuth flow.
import { Github, ArrowLeft } from "lucide-react"; // Icons for visual indicators.
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

// Define metadata specifically for the Login route.
export const metadata: Metadata = {
  title: "Login",
  description: "Authenticate using GitHub to join the DEV_HUB community.",
};

export default function LoginPage() {
  return (
    // Centered container for the login card.
    <div className="w-full max-w-sm mx-auto px-4">

      {/* 1. Back Navigation: Allows users to return to the landing page without logging in. */}
      <div className="mb-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-[10px] font-mono font-bold uppercase tracking-[0.2em] group"
        >
          {/* Animated back arrow component */}
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>
      </div>

      <div className="relative">
        {/* 2. Brand Identity Header: Icons and Typography */}
        <div className="mb-10 text-center">
          <div className="size-20 flex items-center justify-center mx-auto mb-6 animate-float">
            {/* The application icon (favicon) used as a large brand mark. */}
            <Image src="/favicon.ico" alt="Logo" width={80} height={80} className="w-full h-full object-contain drop-shadow-2xl" />
          </div>
          <h1 className="text-3xl font-black tracking-tighter text-white mb-2 uppercase">
            DEV_HUB
          </h1>
          <p className="text-slate-500 font-mono text-[10px] font-bold tracking-widest uppercase">
            Welcome Back
          </p>
        </div>

        {/* 3. Authentication Panel: The high-interaction area of the page. */}
        <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group border-white/10">
          {/* Aesthetic background glow specifically for this card. */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-3xl -mr-16 -mt-16 group-hover:bg-blue-600/10 transition-colors"></div>

          <div className="relative z-10">
            <p className="text-slate-300 text-sm leading-relaxed mb-8 text-center font-medium">
              Synthesize your developer identity and join the global mesh.
            </p>

            {/* 
               The Login Form: 
               Uses a 'use server' action to trigger the Auth.js signIn function.
               This ensures the redirect happens on the server side for maximum security.
            */}
            <form
              action={async () => {
                "use server";
                // Redirect user to the homepage ('/') upon successful GitHub handshake.
                await signIn("github", { redirectTo: "/" });
              }}
            >
              <button
                type="submit"
                className="w-full h-12 bg-blue-600 text-white rounded-xl font-black text-xs flex items-center justify-center gap-3 hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20 active:scale-95 uppercase tracking-widest"
              >
                {/* GitHub branding icon within the button. */}
                <Github size={20} />
                Link Github_Account
              </button>
            </form>
          </div>
        </div>

        {/* 4. Footer Legal/Meta Links: Links for terms and privacy layer protocol. */}
        <div className="mt-8 space-y-4 text-center">
          <p className="text-[10px] font-mono text-slate-600 font-bold uppercase tracking-widest px-8">
            Authorized users only. Access logged by system kernel.
          </p>
          <div className="flex justify-center gap-4 text-[9px] font-mono font-bold text-slate-700 uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-blue-500 transition-colors">Protocol_Terms</a>
            <span className="opacity-20">{"//"}</span>
            <a href="#" className="hover:text-blue-500 transition-colors">Privacy_Layer</a>
          </div>
        </div>
      </div>
    </div>
  );
}
