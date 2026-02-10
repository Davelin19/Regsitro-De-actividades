import axios from "axios";

const http = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
    },
});
// Agregar un interceptor para incluir el token en cada solicitud
http.interceptors.request.use((config => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}), (error) => {
    return Promise.reject(error);
});


// Agregar un interceptor para manejar respuestas

http.interceptors.response.use((response) => {
    return response;
}, (error) => {
    if (error.response && error.response.status === 401) {
        localStorage.removeItem("token");
    }
    return Promise.reject(error);
});

export default http;
