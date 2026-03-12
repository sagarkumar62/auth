import axios from "@/config/axios";
import { UserProfile } from "../../types/profile";

export const getUserProfile = async (): Promise<UserProfile> => {
  const response = await axios.get("users/profile");
  return response.data;
};