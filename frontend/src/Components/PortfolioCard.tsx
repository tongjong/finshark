import { Link } from "react-router-dom";
import { PortfolioGet } from "../Models/Portfolio";

interface Props {
	portfolio: PortfolioGet;
	handleDelPortfolio: (p: string) => void;
}

const PortfolioCard = ({ handleDelPortfolio, portfolio }: Props) => {
	return (
		<div className="flex flex-col w-full p-8 space-y-4 text-center rounded-lg shadow-lg md:w-1/3">
			<Link
				to={`/company/${portfolio}/company-profile`}
				className="pt-6 text-xl font-bold"
			>
				{portfolio.symbol}
			</Link>
			<button
				onClick={() => handleDelPortfolio(portfolio.symbol)}
				className="block w-full py-3 text-white duration-200 border-2 rounded-lg bg-red-500 hover:text-red-500 hover:bg-white border-red-500"
			>
				X
			</button>
		</div>
	);
};

export default PortfolioCard;
