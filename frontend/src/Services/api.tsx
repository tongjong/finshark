import axios from "axios";
import {
	CompanyBalanceSheet,
	CompanyCashFlow,
	CompanyIncomeStatement,
	CompanyKeyMetrics,
	CompanyProfile,
	CompanySearch,
} from "../CompanyInfoTypes/company";

interface SearchResponse {
	data: CompanySearch[];
}

export const searchCompanies = async (query: string) => {
	try {
		return axios.get<SearchResponse>(
			`https://financialmodelingprep.com/api/v3/search-name?query=${query}&limit=10&exchange=NASDAQ&apikey=${process.env.REACT_APP_API_KEY}`
		);
	} catch (error: any) {
		if (axios.isAxiosError(error)) {
			console.log(`axiosError: ${error}`);
			return error.message;
		} else {
			console.log("unexpectedError" + error);
			return "An unexpected error has occured";
		}
	}
};

export const CompanyInfo = async (query: string) => {
	try {
		return await axios.get<CompanyProfile[]>(
			`https://financialmodelingprep.com/api/v3/profile/${query}?apikey=${process.env.REACT_APP_API_KEY}`
		);
	} catch (error: any) {
		console.log("api error: ", error.message);
	}
};

export const getKeyMetrics = async (query: string) => {
	try {
		return await axios.get<CompanyKeyMetrics[]>(
			`https://financialmodelingprep.com/api/v3/key-metrics-ttm/${query}?apikey=${process.env.REACT_APP_API_KEY}`
		);
	} catch (error: any) {
		console.log("api error: ", error.message);
	}
};

export const getIncomeStatement = async (query: string) => {
	try {
		return await axios.get<CompanyIncomeStatement[]>(
			`https://financialmodelingprep.com/api/v3/income-statement/${query}?limit=40&apikey=${process.env.REACT_APP_API_KEY}`
		);
	} catch (error: any) {
		console.log("api error: ", error.message);
	}
};

export const getBalanceSheet = async (query: string) => {
	try {
		return await axios.get<CompanyBalanceSheet[]>(
			`https://financialmodelingprep.com/api/v3/balance-sheet-statement/${query}?limit=40&apikey=${process.env.REACT_APP_API_KEY}`
		);
	} catch (error: any) {
		console.log("api error: ", error.message);
	}
};

export const getCashFlow = async (query: string) => {
	try {
		return await axios.get<CompanyCashFlow[]>(
			`https://financialmodelingprep.com/api/v3/cash-flow-statement/${query}?limit=40&apikey=${process.env.REACT_APP_API_KEY}`
		);
	} catch (error: any) {
		console.log("api error: ", error.message);
	}
};
