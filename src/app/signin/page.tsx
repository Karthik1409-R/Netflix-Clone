"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,  
      password,
    });

    setLoading(false);

    if (error) {
      setError("Invalid login credentials");
    } else if (data?.user) {
      router.push("/browse");
    }
  };

  return (
    <div className="relative min-h-screen w-screen bg-black">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/258d0f77-2241-4282-b613-8354a7675d1a/web/IN-en-20250721-TRIFECTA-perspective_cadc8408-df6e-4313-a05d-daa9dcac139f_large.jpg"
          alt="Netflix Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"/>  
      </div>

      {/* Netflix Logo */}
      <div className="hidden absolute top-4 left-4 sm:top-6 sm:left-8 z-20 lg:block">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png"
          alt="Netflix Logo"
          className="w-24 sm:w-32"
        />
      </div>

      {/* Sign In Box */}
      <div className="absolute inset-0 flex items-center justify-center px-3 sm:px-4">
        <div className="bg-black/75 p-6 sm:p-12 rounded-md w-full max-w-sm sm:max-w-md text-white">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6">Sign In</h1>

          {/* Form */}
          <form onSubmit={handleSignIn} className="space-y-4">
            <input
              type="email"
              placeholder="Email or mobile number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 rounded bg-transparent border border-gray-500 text-white placeholder-gray-400 focus:outline-none focus:border-white"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 rounded bg-transparent border border-gray-500 text-white placeholder-gray-400 focus:outline-none focus:border-white"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded transition"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>

            {error && <p className="text-red-500 text-sm">{error}</p>}
          </form>

          {/* OR Divider */}
          <div className="flex items-center my-4">
            <hr className="flex-grow border-gray-700" />
            <span className="px-2 text-gray-400 text-sm">OR</span>
            <hr className="flex-grow border-gray-700" />
          </div>

          {/* Use Sign-in Code Button */}
          <button className="w-full bg-gray-500/30 hover:bg-gray-500/50 text-white font-semibold py-3 rounded">
            Use a sign-in code
          </button>

          {/* Forgot Password */}
          <div className="mt-4 text-center">
            <a href="#" className="text-sm text-white hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Remember Me */}
          <div className="flex items-center mt-4 text-sm text-gray-400">
            <input
              type="checkbox"
              id="remember"
              className="mr-2 accent-red-600"
            />
            <label htmlFor="remember">Remember me</label>
          </div>

          {/* Sign Up Link */}
          <div className="mt-6 text-sm text-gray-400">
            New to Netflix?{" "}
            <a href="/signup" className="text-white hover:underline">
              Sign up now.
            </a>
          </div>
          
          <p className="text-xs text-gray-500 mt-4 leading-relaxed">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.{" "}
            <a href="#" className="text-blue-500 hover:underline">
              Learn more.
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
