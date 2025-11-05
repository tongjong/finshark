import { Link } from "react-router-dom";

interface CardProps {
	companyName: string;
	ticker: string;
	price: string;
	exchangShortName: string;
	stockExchange: string;
	handleAddPortfolio: (p: string) => void;
}

const Card = ({
	companyName,
	ticker,
	price,
	exchangShortName,
	stockExchange,
	handleAddPortfolio,
}: CardProps) => {
	return (
		<div className="flex flex-col items-center justify-between w-full p-6 bg-slate-100 rounded-lg md:flex-row">
			<Link
				to={`/company/${ticker}/company-profile`}
				className="font-bold text-center text-veryDarkViolet md:text-left"
			>
				{companyName} ({ticker})
			</Link>
			<p className="text-black">${price}</p>

			<p className="font-bold text-black">
				{exchangShortName} - {stockExchange}
			</p>
			<button
				type="button"
				onClick={() => handleAddPortfolio(ticker)}
				className="p-2 px-8 text-white bg-darkBlue rounded-lg hover:opacity-70 focus:outline-none"
			>
				Add to Portfolio
			</button>
		</div>
	);
};

export default Card;
