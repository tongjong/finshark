import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { CompanyBalanceSheet } from "../CompanyInfoTypes/company";
import { getBalanceSheet } from "../Services/api";
import RatioTemp from "../UI/RatioTemp";
import { balanceConfig } from "../CompanyInfoTypes/BalanceConfig";
import Spinner from "./Spinner/Spinner";

const BalanceSheet = () => {
	const ticker = useOutletContext<string>();
	const [balanceSheet, setBalanceSheet] = useState<CompanyBalanceSheet[]>();

	useEffect(() => {
		const fetchData = async () => {
			const res = await getBalanceSheet(ticker);
			if (res?.data) setBalanceSheet(res.data);
		};

		fetchData();
	}, [ticker]);

	return (
		<div>
			{balanceSheet ? (
				<>
					<RatioTemp data={balanceSheet[0]} config={balanceConfig} />
				</>
			) : (
				<>
					<Spinner />
				</>
			)}
		</div>
	);
};

export default BalanceSheet;
