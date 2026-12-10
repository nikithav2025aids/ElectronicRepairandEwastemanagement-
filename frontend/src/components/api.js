import axios from "axios"

const API = axios.create({
    baseURL: import.meta.env.DEV
        ? "http://localhost:5000"
        : "https://electronic-repairand-ewastemanageme-tau.vercel.app"
})

export default API