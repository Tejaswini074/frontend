import { api } from "./api";

export const signupApi = (email: string, password: string) => {
  return api.post("/auth/signup", { email, password });
};

export const loginApi = (email: string, password: string) => {
  return api.post("/auth/login", { email, password });
};