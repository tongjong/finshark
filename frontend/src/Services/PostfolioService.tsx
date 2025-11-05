import { apiInstance } from "./apiInstance";
import { PortfolioGet, PortfolioPost } from "../Models/Portfolio";
import { errorHandler } from "../Helpers/ErrorHandler";

export const AddPortfolioAPI = async (symbol: string) => {
	try {
		return apiInstance.post<PortfolioPost>("/portfolio/?Symbol=" + symbol);
	} catch (e) {
		errorHandler(e);
	}
};

export const DeletePortfolioAPI = async (symbol: string) => {
	try {
		return apiInstance.delete<PortfolioPost>("/portfolio/?Symbol=" + symbol);
	} catch (e) {
		errorHandler(e);
	}
};

export const GetPortfolioAPI = async () => {
	try {
		return apiInstance.get<PortfolioGet[]>("/portfolio");
	} catch (e) {
		errorHandler(e);
	}
};
