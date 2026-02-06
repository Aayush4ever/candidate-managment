import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/candidates",
});

export const getCandidates = () => API.get("/");
export const getCandidate = (id) => API.get(`/${id}`);
export const createCandidate = (data) => API.post("/", data);
export const updateCandidate = (id, data) => API.put(`/${id}`, data);
export const deleteCandidate = (id) => API.delete(`/${id}`);
