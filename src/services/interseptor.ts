import axios from "axios";
import { API_URL } from "../config/api.config";

const instance = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

instance.interceptors.request.use(async (config) => {

    console.log("< REQUEST >", config.url, config.params, config.data);
    return config;
});


instance.interceptors.response.use(
    (config) => {

        return config;
    },

    async (error) => {
        console.log(error?.response?.data?.message || error.message);
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._isRetry) {
            originalRequest._isRetry = true;
            return instance.request(originalRequest);
        } else if (originalRequest._isRetry && error.response.status === 401) {
            // store.remove("");
            // window.location.href = RouterEnum.LOGIN;
        }
        throw error?.response?.data || error.message;
    }
);

export default instance;
