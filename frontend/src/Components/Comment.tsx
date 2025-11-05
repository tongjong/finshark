import { getCommentsApi, postCommentApi } from "../Services/CommentService";
import { toast } from "react-toastify";
import CommentForm from "./CommentForm";
import CommentList from "./CommentList";
import { useEffect, useState } from "react";
import { CommentGet, CommentInputs } from "../Models/Comment";
import Spinner from "./Spinner/Spinner";

interface Props {
	stockSymbol: string;
}

const Comment = ({ stockSymbol }: Props) => {
	const [comments, setComments] = useState<CommentGet[] | null>(null);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		getComments();
	}, []);

	const handleComment = async (form: CommentInputs) => {
		await postCommentApi(form.title, form.comment, stockSymbol)
			.then((res) => {
				if (res) {
					toast.success("Comment  created  successfully!");
					getComments();
				}
			})
			.catch((e) => {
				toast.warning(e);
			});
	};

	const getComments = async () => {
		setLoading(true);
		await getCommentsApi(stockSymbol).then((res) => {
			setLoading(false);
			if (res) setComments(res.data);
		});
	};

	return (
		<div className="flex flex-col">
			{loading ? <Spinner /> : <CommentList comments={comments} />}

			<CommentForm handleComment={handleComment} />
		</div>
	);
};

export default Comment;
