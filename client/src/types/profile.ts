export interface UserProfile {
  _id: string;
  name: string;
  email: string;
  bio?: string;
}
export interface UpdateProfilePayload {
  name: string;
  bio?: string;
}