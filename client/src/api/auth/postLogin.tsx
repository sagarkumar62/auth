import axios from "@/config/axios";
import { LoginPayload, LoginResponse } from "@/types/login";

export const postLogin = async (
  payload: LoginPayload
): Promise<LoginResponse> => {
  const response = await axios.post("/auth/login", payload);

  return response.data;
};