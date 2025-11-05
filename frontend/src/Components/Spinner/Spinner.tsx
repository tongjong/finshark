import { ClipLoader } from "react-spinners";
import "./Spinner.css";

interface Props {
	isLoading?: boolean;
}

const Spinner = ({ isLoading = true }: Props) => {
	return (
		<div id="spinner">
			<ClipLoader
				color="#36d7b7"
				loading={isLoading}
				size={35}
				aria-label="Spinner Loading"
				data-testid="loader"
			/>
		</div>
	);
};

export default Spinner;
