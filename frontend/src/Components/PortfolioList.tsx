import { PortfolioGet } from "../Models/Portfolio";
import PortfolioCard from "./PortfolioCard";

interface Props {
	portfolioList: PortfolioGet[] | null;
	handleDelPortfolio: (p: string) => void;
}

const PortfolioList = ({ handleDelPortfolio, portfolioList }: Props) => {
	return (
		<section id="portfolio">
			<h2 className="my-3 text-3xl font-semibold text-center md:text-4xl">
				My Portfolio
			</h2>
			<div className="relative flex flex-col items-center max-w-5xl mx-auto space-y-10 px-10 mb-5 md:px-6 md:space-y-0 md:space-x-7 md:flex-row">
				{portfolioList && portfolioList.length > 0 ? (
					portfolioList.map((p) => (
						<PortfolioCard
							key={p.id}
							portfolio={p}
							handleDelPortfolio={handleDelPortfolio}
						/>
					))
				) : (
					<h3 className="mb-3 mt-3 text-xl font-semibold text-center md:text-xl">
						Your portfolio is empty.
					</h3>
				)}
			</div>
		</section>
	);
};

export default PortfolioList;
