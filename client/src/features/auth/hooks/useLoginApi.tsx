"use client";

import { useMutation } from "@tanstack/react-query";
import { postLogin } from "@/api/auth/postLogin";

interface LoginPayload {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
}

export const useLoginApi = () => {
  return useMutation<LoginResponse, Error, LoginPayload>({
    mutationFn: postLogin,
  });
};