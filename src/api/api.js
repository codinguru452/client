import axios from "axios";

const baseURL = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/+$/, "");

const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export function getErrorMessage(error) {
  if (axios.isAxiosError(error)) {
    if (error.code === "ERR_CANCELED") return "Request cancelled.";
    if (error.response) {
      const payload = error.response.data;
      const message = payload?.message;
      return Array.isArray(message)
        ? message.join(", ")
        : message || `The server returned an error (${error.response.status}).`;
    }
    if (error.request) {
      return `Could not reach the API at ${baseURL}. Check that your NestJS server is running and CORS is enabled.`;
    }
  }
  return error?.message || "Something went wrong. Please try again.";
}

export default api;