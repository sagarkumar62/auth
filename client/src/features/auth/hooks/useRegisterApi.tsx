"use client";

import { useMutation } from "@tanstack/react-query";
import { postRegister } from "@/api/auth/postRegister";

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

interface RegisterResponse {
  message: string;
}

export const useRegisterApi = () => {
  return useMutation<RegisterResponse, Error, RegisterPayload>({
    mutationFn: postRegister,
  });
};