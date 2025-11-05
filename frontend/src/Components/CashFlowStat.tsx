import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { CompanyCashFlow } from "../CompanyInfoTypes/company";
import { getCashFlow } from "../Services/api";
import TableTemp from "../UI/TableTemp";
import { CashFlowConfig } from "../CompanyInfoTypes/CashFlowConfig";
import Spinner from "./Spinner/Spinner";

const CashFlowStat = () => {
	const ticker = useOutletContext<string>();
	const [cashFlow, setCashFLow] = useState<CompanyCashFlow[]>();

	useEffect(() => {
		const fetchData = async () => {
			const res = await getCashFlow(ticker);
			if (res?.data) setCashFLow(res.data);
		};

		fetchData();
	}, [ticker]);

	return (
		<>
			{cashFlow ? (
				<>
					<TableTemp data={cashFlow} config={CashFlowConfig} />
				</>
			) : (
				<>
					<Spinner />
				</>
			)}
		</>
	);
};

export default CashFlowStat;
