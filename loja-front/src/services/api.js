import axios from "axios";

// A baseURL aponta para a aplicação backend, implementada na aula anterior
const api = axios.create({
    baseURL: "http://localhost:5000/api"
});

export default api;