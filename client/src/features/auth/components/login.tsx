"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLoginApi } from "@/features/auth/hooks/useLoginApi";
import Link from "next/link"; // ← added

export default function Login() {
  const router = useRouter();
  const loginMutation = useLoginApi();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isDark, setIsDark] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate(
      { email, password },
      {
        onSuccess: (data) => {
          localStorage.setItem("token", data.token);
          router.push("/profile");
        },
        onError: () => {
          alert("Invalid credentials");
        },
      }
    );
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-6 transition-all duration-300 ${
        isDark
          ? "bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white"
          : "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 text-slate-900"
      }`}
    >
      {/* Theme Toggle */}
      <button
        onClick={() => setIsDark(!isDark)}
        className={`fixed top-6 right-6 p-3 rounded-2xl shadow-2xl transition-all duration-300 ${
          isDark
            ? "bg-yellow-400/20 backdrop-blur-sm hover:bg-yellow-400/30 text-yellow-300 shadow-yellow-500/25"
            : "bg-indigo-500/20 backdrop-blur-sm hover:bg-indigo-500/30 text-indigo-400 shadow-indigo-500/25"
        }`}
        aria-label="Toggle theme"
      >
        {isDark ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </svg>
        )}
      </button>

      {/* Login Card */}
      <div
        className={`w-full max-w-md p-8 rounded-3xl shadow-2xl backdrop-blur-xl transition-all duration-500 ${
          isDark
            ? "bg-white/10 border border-white/20 shadow-black/20"
            : "bg-white/80 border border-slate-200 shadow-slate-200/50"
        }`}
      >
        <div className="text-center mb-8">
          <p className={`text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Sign in to your account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              className={`block text-sm font-medium mb-2 ${
                isDark ? "text-slate-300" : "text-slate-700"
              }`}
            >
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 py-3 rounded-2xl border-2 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/30 transition-all duration-200 text-lg placeholder-slate-400 ${
                isDark
                  ? "border-white/20 text-white hover:border-white/40 focus:border-white/50 shadow-xl shadow-black/20"
                  : "border-slate-200 text-slate-900 hover:border-indigo-300 focus:border-indigo-400 shadow-sm hover:shadow-md"
              }`}
              required
            />
          </div>

          <div>
            <label
              className={`block text-sm font-medium mb-2 ${
                isDark ? "text-slate-300" : "text-slate-700"
              }`}
            >
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-3 rounded-2xl border-2 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/30 transition-all duration-200 text-lg placeholder-slate-400 ${
                isDark
                  ? "border-white/20 text-white hover:border-white/40 focus:border-white/50 shadow-xl shadow-black/20"
                  : "border-slate-200 text-slate-900 hover:border-indigo-300 focus:border-indigo-400 shadow-sm hover:shadow-md"
              }`}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loginMutation.isPending}
            className={`w-full py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-2xl ${
              loginMutation.isPending
                ? "bg-slate-600/50 cursor-not-allowed shadow-slate-500/25"
                : isDark
                ? "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-emerald-500/40 hover:shadow-emerald-600/60"
                : "bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-indigo-500/40 hover:shadow-indigo-600/60"
            }`}
          >
            {loginMutation.isPending ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/10">
          <p className={`text-center text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-semibold hover:underline transition-colors duration-200 underline-offset-2 hover:text-indigo-400"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}