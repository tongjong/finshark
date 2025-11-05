import { useEffect, useState } from "react";
import { CompanyKeyMetrics } from "../CompanyInfoTypes/company";
import { useOutletContext } from "react-router";
import { getKeyMetrics } from "../Services/api";
import RatioTile from "../UI/RatioTemp";
import { tableConfig } from "../CompanyInfoTypes/tableConfig";
import Spinner from "./Spinner/Spinner";
import Comment from "./Comment";

const CompanyProfile = () => {
	const ticker = useOutletContext<string>();
	const [companyData, setCompanyData] = useState<CompanyKeyMetrics>();

	useEffect(() => {
		const keyMetrics = async () => {
			const res = await getKeyMetrics(ticker);
			setCompanyData(res?.data[0]);
		};
		keyMetrics();
	}, [ticker]);

	return (
		<>
			{companyData ? (
				<>
					<RatioTile data={companyData} config={tableConfig} />
					<Comment stockSymbol={ticker} />
				</>
			) : (
				<>
					<Spinner />
				</>
			)}
		</>
	);
};

export default CompanyProfile;
