import { useEffect, useState } from "react";
import CardList from "../Components/CardList";
import Search from "../Components/Search";
import { searchCompanies } from "../Services/api";
import { CompanySearch } from "../CompanyInfoTypes/company";
import PortfolioList from "../Components/PortfolioList";
import { PortfolioGet } from "../Models/Portfolio";
import {
	AddPortfolioAPI,
	DeletePortfolioAPI,
	GetPortfolioAPI,
} from "../Services/PostfolioService";
import { toast } from "react-toastify";

function SearchPage() {
	const [search, setSearch] = useState<string>("");
	const [searchResult, setSearchResult] = useState<CompanySearch[]>([]);
	const [portfolioList, setPortfolioList] = useState<PortfolioGet[] | null>([]);
	const [error, setError] = useState<string>("");

	useEffect(() => {
		getPortfolio();
	}, []);

	const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
		setSearch(e.target.value);
	};

	const handleAddPortfolio = async (ticker: string) => {
		await AddPortfolioAPI(ticker)
			.then((res) => {
				if (res?.status === 204) {
					toast.success("stock added to portfolio");
					getPortfolio();
				}
			})
			.catch((e) => toast.warning("Could  not add to portfolios."));
	};

	const getPortfolio = async () => {
		await GetPortfolioAPI()
			.then((res) => {
				if (res?.data) {
					setPortfolioList(res.data);
				}
			})
			.catch((e) => toast.warning("Could  not get portfolios!"));
	};
	const handleDelPortfolio = async (portfolio: string) => {
		await DeletePortfolioAPI(portfolio)
			.then((res) => {
				if (res?.status === 200) {
					toast.success("stock deleted from portfolio");
					getPortfolio();
				}
			})
			.catch((e) => toast.warning("Could  not delete portfolio!"));
	};

	const onSearch = async (e: React.SyntheticEvent) => {
		e.preventDefault();
		const res = await searchCompanies(search);

		if (typeof res === "string") setError(res);
		else if (Array.isArray(res?.data)) setSearchResult(res?.data);
	};

	return (
		<div className="Search">
			<Search onSearch={onSearch} handleSearch={handleSearch} search={search} />
			{error && <p>{error}</p>}
			<PortfolioList
				portfolioList={portfolioList}
				handleDelPortfolio={handleDelPortfolio}
			/>
			<CardList
				searchResult={searchResult}
				handleAddPortfolio={handleAddPortfolio}
			/>
		</div>
	);
}

export default SearchPage;
