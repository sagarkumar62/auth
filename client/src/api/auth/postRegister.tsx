import axios from "@/config/axios";

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

interface RegisterResponse {
  message: string;
  user: {
    name: string;
    email: string;
  };
}

export const postRegister = async (
  payload: RegisterPayload
): Promise<RegisterResponse> => {
  const response = await axios.post("/auth/register", payload);

  return response.data;
};