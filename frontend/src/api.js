import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

export const getPosts = async () => (await api.get("/posts")).data;
export const createPost = async (post) => (await api.post("/posts", post)).data;
export const deletePost = async (id) => (await api.delete(`/posts/${id}`)).data;