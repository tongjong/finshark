export type CommentPost = {
	title: string;
	content: string;
};

export interface CommentGet {
	title: string;
	content: string;
	createdBy: string;
	id: number;
	createdOn: Date;
	stockId: number;
}

export type CommentInputs = {
	title: string;
	comment: string;
};
