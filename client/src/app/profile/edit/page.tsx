"use client";

import UpdateProfile from "@/features/profile/components/updateProfile";

export default function EditProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-2xl mx-auto">
        <UpdateProfile />
      </div>
    </div>
  );
}