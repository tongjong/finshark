import { incomeConfig } from "../CompanyInfoTypes/IncomeConfig";
import { tableConfig } from "../CompanyInfoTypes/tableConfig";
import RatioTemp from "../UI/RatioTemp";
import TableTemp from "../UI/TableTemp";
import { testIncomeStatementData } from "../testData";

const DesignPage = () => {
	return (
		<div>
			<h1>
				Design guide - This is Finshark's design guide. These are reusable
				components of the app with brief instructions on how to use them.
			</h1>

			<RatioTemp config={tableConfig} data={testIncomeStatementData} />
			<TableTemp config={incomeConfig} data={testIncomeStatementData} />
		</div>
	);
};

export default DesignPage;
