import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { CompanyProfile } from "../CompanyInfoTypes/company";
import { CompanyInfo } from "../Services/api";
import Dashboard from "../Components/Dashboard";
import Sidebar from "../Components/Sidebar";
import Tile from "../UI/Tile";

const CompanyPage = () => {
	const { ticker } = useParams();
	const [company, setCompany] = useState<CompanyProfile>();
	const [dataReady, setDataReady] = useState(false);

	useEffect(() => {
		const getCompanyProfile = async () => {
			const res = await CompanyInfo(ticker!);
			setCompany(res?.data[0]);
			setDataReady(true);
		};
		getCompanyProfile();
	}, [ticker]);

	return (
		<div>
			{dataReady && !company ? (
				<p>Company not found.</p>
			) : (
				<div className="w-full relative flex ct-docs-disable-sidebar-content overflow-x-hidden">
					<Sidebar />
					<Dashboard ticker={ticker!}>
						<Tile title="Company Name" subtitle={company?.companyName} />
						<Tile title="price" subtitle={company?.price} />
						<Tile title="Sector" subtitle={company?.sector} />
						<Tile title="DCF" subtitle={company?.dcf} />
						<p className="bg-white shadow rounded text-medium text-gray-900 m-4 p-3">
							{company?.description}
						</p>
					</Dashboard>
				</div>
			)}
		</div>
	);
};

export default CompanyPage;
