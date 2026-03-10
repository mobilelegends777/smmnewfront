import axios from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    "X-Requested-With": "XMLHttpRequest",
    Accept: "application/json",
  },
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url;

    // Ignore 401 for logout requests or fetch user check
    if (status === 401 && url !== "/client/logout" && url !== "/api/user") {
      window.location.href = "/"; // only redirect for "real" unauthorized requests
    }

    return Promise.reject(error);
  }
);

export default axiosClient;