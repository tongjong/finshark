import { CompanySearch } from "../CompanyInfoTypes/company";
import Card from "./Card";

interface Props {
	searchResult: CompanySearch[];
	handleAddPortfolio: (e: any) => void;
}

const CardList = ({ handleAddPortfolio, searchResult }: Props) => {
	return (
		<div>
			{searchResult.length > 0 ? (
				searchResult.map((c) => (
					<Card
						key={c.symbol}
						companyName={c.name}
						ticker={c.symbol}
						price={c.currency}
						stockExchange={c.stockExchange}
						exchangShortName={c.exchangeShortName}
						handleAddPortfolio={handleAddPortfolio}
					/>
				))
			) : (
				<p className="mb-3 mt-3 text-xl font-semibold text-center md:text-xl">
					No results
				</p>
			)}
		</div>
	);
};

export default CardList;
