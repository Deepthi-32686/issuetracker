import axios from "axios";

const BASE_URL = "http://localhost:8000/api";

// USERS
export const getUsers = () => {
  return axios.get(`${BASE_URL}/users`);
};

export const registerUser = (user) => {
  return axios.post(`${BASE_URL}/users/register`, user);
};

// ISSUES
export const getIssues = () => {
  return axios.get(`${BASE_URL}/issues`);
};

export const createIssue = (issue) => {
  return axios.post(`${BASE_URL}/issues`, issue);
};

export const deleteIssue = (id) => {
  return axios.delete(`${BASE_URL}/issues/${id}`);
};

// UPDATE ISSUE
export const updateIssue = (id, issue) => {
  return axios.put(`${BASE_URL}/issues/${id}`, issue);
};