import { errorHandler } from "../Helpers/ErrorHandler";
import { CommentGet, CommentPost } from "../Models/Comment";
import { apiInstance } from "./apiInstance";

export const postCommentApi = async (
	title: string,
	content: string,
	symbol: string
) => {
	try {
		return await apiInstance.post<CommentPost>("/comment/" + symbol, {
			title,
			content,
		});
	} catch (error) {
		errorHandler(error);
	}
};

export const getCommentsApi = async (symbol: string) => {
	try {
		return await apiInstance.get<CommentGet[]>("/comment/?Symbol=" + symbol);
	} catch (error) {
		errorHandler(error);
	}
};
