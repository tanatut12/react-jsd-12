import axios from "axios";

const DEFAULT_API_URL = import.meta.env.VITE_API_URL || "";

export const fetchUtil = async (
    method = "GET",
    endpoint = "/",
    body,
    headers = {},
    apiUrl = DEFAULT_API_URL,
    options = {},
    customToken = false
) => {
    const baseURL = `${String(apiUrl || "").replace(/\/+$/, "")}/${String(
        endpoint
    ).replace(/^\/+/, "")}`;
    const queryName = method.toUpperCase() === "GET" ? "params" : "data";
    const token = customToken || localStorage.getItem("token");

    const api = axios.create({
        baseURL,
    });

    api.interceptors.request.use((config) => {
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    });

    api.interceptors.response.use(
        (response) => response,
        (error) => {
            if (error?.response?.status === 401) {
                localStorage.removeItem("token");
                window.location.href = "/login";
            }
            return Promise.reject(error?.response?.data || error);
        }
    );

    const contentTypeHeader =
        body instanceof FormData ? {} : { "Content-Type": "application/json" };
    try {
        const response = await api.request({
            method,
            baseURL,
            [queryName]: body,
            headers: {
                Accept: "application/json",
                "Cache-Control": "no-cache",
                ...contentTypeHeader,
                ...headers,
            },
            ...options,
        });

        return response.data;
    } catch (error) {
        if (error?.status === 401) {
            localStorage.removeItem("token");
            window.location.href = "/login";
        }

        const normalizedError = new Error(
            error?.message || "Request failed. Please try again."
        );
        normalizedError.status = error?.status;
        normalizedError.data = error;
        throw normalizedError;
    }
};

export default fetchUtil;
