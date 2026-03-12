import axios from "@/config/axios";
import { UpdateProfilePayload } from "@/types/profile";

export const putUserProfile = async (payload: UpdateProfilePayload) => {
  const response = await axios.put("users/profile", payload);
  return response.data;
};