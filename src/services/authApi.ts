import axios from "axios";

const BASE_URL = "http://192.168.22.45:5000"; 

export const signupApi = (email: string, password: string) => {
  return axios.post(`${BASE_URL}/auth/signup`, { email, password });
};

export const loginApi = (email: string, password: string) => {
  return axios.post(`${BASE_URL}/auth/login`, { email, password });
};