import { axiosInstance } from "../config/api";
import type { FetchTasksOptions } from "../interfaces/data.interfaces";

export const userDataFetch = () => {
  return axiosInstance.get(`/auth/user`);
};

export const login = (formData: any) => {
  return axiosInstance.post(`/api/auth/login`, formData);
};

export const register = (FormData: any) => {
  return axiosInstance.post(`/api/user/register`, FormData);
};

export const refresh = () => {
  return axiosInstance.post(
    `/api/auth/refresh-token`,
    {},
    { withCredentials: true }
  );
};

export const createUrl = (FormData: any) => {
  return axiosInstance.post(`/url`, FormData, { withCredentials: true });
};

export const shortLinks = (id: string) => {
  return axiosInstance.get(`/url/${id}`);
};

export const getUrls = (skip: number, limit: number) => {
  return axiosInstance.get(`/url?skip=${skip}&limit=${limit}`, {
    withCredentials: true,
  });
};

export const logoutUser = () => {
  return axiosInstance.get("/api/auth/logout", { withCredentials: true });
};

export const sendOtp = (data: { email: string }) => {
  return axiosInstance.post("/api/auth/otp-send", data);
};

export const verifyOtp = (data: any) => {
  return axiosInstance.post("/api/auth/otp-verify", data);
};
export const checkUsername = (data: any) => {
  return axiosInstance.get(`/api/user/check-name?name=${data.name}`);
};

export const fetchTasks = (data: FetchTasksOptions) => {
  return axiosInstance.get("/api/admin/task", { params: data });
};

export const fetchSubmissions = (data: { taskId: string }) => {
  return axiosInstance.get(`/api/user/submisstion/${data.taskId}`, {
    withCredentials: true,
  });
};

export const createSubmission = (data: {
  description: string;
  documents: string;
  taskId: string;
  userId: string;
}) => {
  return axiosInstance.post(`/api/user/submission`, data, { withCredentials: true });
};

export const updateSubmission = (data: {
  description: string;
  documents: string;
}) => {
  return axiosInstance.patch(`/api/user/submission`, data, { withCredentials: true });
};

export const uploadAttchment = ()=>{
  
}
