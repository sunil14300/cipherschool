import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const fetchAssignments = () => API.get("/assignments");

export const fetchAssignmentById = (id) =>
  API.get(`/assignments/${id}`);

export const executeQuery = (data) =>
  API.post("/execute", data);

export const getHint = (data) =>
  API.post("/hint", data);