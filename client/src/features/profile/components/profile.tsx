"use client";

import { useProfileApi } from "@/features/profile/hooks/useProfileApi";
import { User, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { profileQuery } = useProfileApi();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token"); // remove auth token
    router.push("/login"); // redirect to login
  };

  if (profileQuery.isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-950">
        <div className="animate-spin rounded-full h-14 w-14 border-4 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  if (profileQuery.isError || !profileQuery.data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-950 text-red-400 text-xl">
        Failed to load profile
      </div>
    );
  }

  const profile = profileQuery.data;

  const avatarUrl =
    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-zinc-950 to-black text-white flex">

      {/* Sidebar */}
      <aside className="w-72 bg-zinc-900 border-r border-zinc-800 hidden lg:flex flex-col">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-9 h-9 bg-blue-600 rounded-2xl flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <span className="text-2xl font-bold tracking-tight">Account</span>
          </div>

          <nav className="space-y-2">
            <div className="flex items-center gap-3 px-4 py-3 bg-zinc-800 rounded-2xl text-blue-400 font-medium">
              <User size={22} />
              Profile
            </div>
          </nav>
        </div>

        {/* Logout Button */}
        <div className="mt-auto p-8">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-zinc-400 hover:text-red-400 transition-all"
          >
            <LogOut size={22} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 lg:p-12 overflow-auto">
        <div className="max-w-3xl mx-auto">

          {/* Header */}
          <div className="mb-10">
            <h1 className="text-5xl font-semibold tracking-tighter">
              My Profile
            </h1>
            <p className="text-zinc-400 mt-2 text-lg">
              Your account information
            </p>
          </div>

          {/* Profile Card */}
          <div className="bg-zinc-900/70 backdrop-blur-xl border border-zinc-700 rounded-3xl p-10 shadow-2xl">

            <div className="flex flex-col sm:flex-row gap-8 items-center">

              <div className="w-40 h-40 rounded-3xl overflow-hidden ring-4 ring-zinc-700 shadow-inner">
                <img
                  src={avatarUrl}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-center sm:text-left">
                <h2 className="text-4xl font-semibold">{profile.name}</h2>
                <p className="text-zinc-400 mt-2 text-xl">{profile.email}</p>

                <div className="inline-flex mt-6 px-5 py-1.5 bg-emerald-500/10 text-emerald-400 rounded-2xl text-sm font-medium border border-emerald-500/20">
                  Active Account
                </div>
              </div>

            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 text-sm">
            <p className="font-semibold text-zinc-400">
              Registration Details
            </p>
            <p className="text-zinc-500 mt-1">
              Account email:{" "}
              <span className="text-zinc-300">{profile.email}</span>
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}