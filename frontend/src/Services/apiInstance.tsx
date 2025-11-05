import axios from "axios";

export const apiInstance = axios.create({
	baseURL: "http://localhost:5241/api",
	headers: {
		"Content-Type": "application/json",
		Authorization: `Bearer ${localStorage.getItem("token")}`,
		Accept: ["application/json", "charset=utf-8"],
	},
});
