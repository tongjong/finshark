import React from "react";
import CommentItem from "./CommentItem";
import { CommentGet } from "../Models/Comment";

interface Props {
	comments: CommentGet[] | null;
}
const CommentList = ({ comments }: Props) => {
	return (
		<div>
			{comments && comments.length > 0 ? (
				comments.map((c) => (
					<React.Fragment key={c.id}>
						<CommentItem
							content={c.content}
							createdBy={c.createdBy}
							title={c.title}
							createdOn={c.createdOn}
						/>
					</React.Fragment>
				))
			) : (
				<p className="p-4"> No comments yet. </p>
			)}
		</div>
	);
};

export default CommentList;
