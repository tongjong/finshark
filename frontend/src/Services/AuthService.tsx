import { errorHandler } from "../Helpers/ErrorHandler";
import { UserProfileToken } from "../Models/User";
import { apiInstance } from "./apiInstance";

export const loginAPI = async (username: string, password: string) => {
	try {
		return await apiInstance.post<UserProfileToken>("/account/login", {
			username,
			password,
		});
	} catch (error) {
		errorHandler(error);
	}
};

export const registerAPI = async (
	username: string,
	email: string,
	password: string
) => {
	try {
		return await apiInstance.post<UserProfileToken>("/account/register", {
			username,
			email,
			password,
		});
	} catch (error) {
		errorHandler(error);
	}
};
