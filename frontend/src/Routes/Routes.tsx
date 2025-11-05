import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import HomePage from "../Pages/HomePage";
import SeachPage from "../Pages/SeachPage";
import CompanyPage from "../Pages/CompanyPage";
import CompanyProfile from "../Components/CompanyProfile";
import IncomeStatement from "../Components/IncomeStatement";
import DesignPage from "../Pages/DesignPage";
import BalanceSheet from "../Components/BalanceSheet";
import CashFlowStat from "../Components/CashFlowStat";
import LoginPage from "../Pages/LoginPage";
import RegisterPage from "../Pages/RegisterPage";
import ProtectedRoutes from "./ProtectedRoutes";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <App />,
		children: [
			{ index: true, element: <HomePage /> },
			{ path: "login", element: <LoginPage /> },
			{ path: "register", element: <RegisterPage /> },
			{
				path: "search",
				element: (
					<ProtectedRoutes>
						<SeachPage />
					</ProtectedRoutes>
				),
			},
			{ path: "design-guide", element: <DesignPage /> },
			{
				path: "company/:ticker",
				element: (
					<ProtectedRoutes>
						<CompanyPage />
					</ProtectedRoutes>
				),
				children: [
					{ path: "company-profile", element: <CompanyProfile /> },
					{ path: "income-statement", element: <IncomeStatement /> },
					{ path: "balance-sheet", element: <BalanceSheet /> },
					{ path: "cashflow-statement", element: <CashFlowStat /> },
				],
			},
		],
	},
]);
