import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { CompanyIncomeStatement } from "../CompanyInfoTypes/company";
import { getIncomeStatement } from "../Services/api";
import TableTemp from "../UI/TableTemp";
import { incomeConfig } from "../CompanyInfoTypes/IncomeConfig";
import Spinner from "./Spinner/Spinner";

const IncomeStatement = () => {
	const ticker = useOutletContext<string>();
	const [incomeStat, setIncomeStat] = useState<CompanyIncomeStatement[]>();

	useEffect(() => {
		const fetchData = async () => {
			const res = await getIncomeStatement(ticker);
			if (res?.data) setIncomeStat(res?.data);
		};
		fetchData();
	}, [ticker]);

	return (
		<>
			{incomeStat ? (
				<>
					<TableTemp data={incomeStat} config={incomeConfig} />
				</>
			) : (
				<>
					<Spinner />
				</>
			)}
		</>
	);
};

export default IncomeStatement;
