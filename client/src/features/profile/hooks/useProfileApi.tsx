"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getUserProfile } from "@/api/profile/getUserProfile";
import { putUserProfile } from "@/api/profile/putUserProfile";
import { UserProfile, UpdateProfilePayload } from "@/types/profile";

export const useProfileApi = () => {
  const queryClient = useQueryClient();

  const profileQuery = useQuery<UserProfile>({
    queryKey: ["profile"],
    queryFn: getUserProfile,
    staleTime: 0,           // ← important: always treat as possibly stale
  });

  const updateProfile = useMutation({
    mutationFn: (payload: UpdateProfilePayload) => putUserProfile(payload),

    // Best practice: await the invalidation so UI updates reliably
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["profile"],
        refetchType: "active",   // forces refetch even in edge cases
      });
    },

    // Optional: optimistic update for instant feel (highly recommended)
    onMutate: async (newData) => {
      await queryClient.cancelQueries({ queryKey: ["profile"] });

      const previousData = queryClient.getQueryData<UserProfile>(["profile"]);

      if (previousData) {
        queryClient.setQueryData<UserProfile>(["profile"], {
          ...previousData,
          name: newData.name,
          bio: newData.bio ?? previousData.bio,
        });
      }

      return { previousData };
    },

    onError: (err, newData, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(["profile"], context.previousData);
      }
    },
  });

  return {
    profileQuery,
    updateProfile,
  };
};