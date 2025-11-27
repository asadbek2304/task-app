import { API_URL } from "@/config/constants";
import axios from "axios";

const request = axios.create({
  baseURL: API_URL,
  timeout: 16000,
});

request.interceptors.request.use(
  (config) => config,
  (error) => errorHandler(error),
);

function errorHandler(error: any) {
  return Promise.reject(error);
}

request.interceptors.response.use((response) => {
  return response.data
}, errorHandler);

export default request;
