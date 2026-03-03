import axiosInstance from "./axiosConfig";

export const login = (credentials) => {
  return axiosInstance.post("/auth/login", credentials);
};

export const register = (userData) => {
  return axiosInstance.post("/auth/register", userData);
};