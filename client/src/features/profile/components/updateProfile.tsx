"use client";

import { useState, useEffect } from "react";
import { useProfileApi } from "@/features/profile/hooks/useProfileApi";
import { Camera, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function UpdateProfile() {
  const { profileQuery, updateProfile } = useProfileApi();

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");

  useEffect(() => {
    if (profileQuery.data) {
      setName(profileQuery.data.name);
      setBio(profileQuery.data.bio ?? "");
    }
  }, [profileQuery.data]);

  if (profileQuery.isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-14 w-14 border-4 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  if (profileQuery.isError || !profileQuery.data) {
    return <div className="min-h-screen bg-zinc-950 text-red-400 flex items-center justify-center text-xl">Error loading profile</div>;
  }

  const profile = profileQuery.data;
  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=3b82f6&color=fff&size=256`;

  const handleSubmit = () => {
    if (!name.trim()) return;
    updateProfile.mutate({ name, bio });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 to-black flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <Link
          href="/profile"
          className="flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition"
        >
          <ArrowLeft size={20} />
          Back to Profile
        </Link>

        <div className="bg-zinc-900/80 backdrop-blur-2xl border border-zinc-700 rounded-3xl p-12 shadow-2xl">
          <h1 className="text-4xl font-semibold mb-10 tracking-tight">Edit Profile</h1>

          {/* Avatar */}
          <div className="flex items-center gap-8 mb-12">
            <div className="relative">
              <div className="w-32 h-32 rounded-3xl overflow-hidden ring-4 ring-zinc-700">
                <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" />
              </div>
              <button className="absolute -bottom-2 -right-2 bg-zinc-800 hover:bg-blue-600 p-4 rounded-2xl shadow-xl transition-all">
                <Camera size={22} />
              </button>
            </div>

            <div>
              <h3 className="text-2xl font-semibold">{profile.name}</h3>
              <p className="text-zinc-400 mt-1">{profile.email}</p>
            </div>
          </div>

          {/* Fields */}
          <div className="space-y-8">
            <div>
              <label className="text-zinc-400 text-sm font-medium block mb-3">Display Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 focus:border-blue-500 rounded-2xl px-6 py-4 text-lg outline-none"
              />
            </div>

            <div>
              <label className="text-zinc-400 text-sm font-medium block mb-3">Bio</label>
              <textarea
                rows={6}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 focus:border-blue-500 rounded-3xl px-6 py-4 text-lg outline-none resize-y"
                placeholder="Write something about yourself..."
              />
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={handleSubmit}
                disabled={updateProfile.isPending}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 px-10 py-4 rounded-2xl font-semibold text-lg transition-all active:scale-95 flex items-center gap-3"
              >
                {updateProfile.isPending ? "Saving..." : "Update Profile"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}