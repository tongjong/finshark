export interface PortfolioGet {
	id: number;
	symbol: string;
	purchase: number;
	companyName: string;
	lastDiv: number;
	industry: string;
	marketCap: number;
	commentts: any;
}

export interface PortfolioPost {
	symbol: string;
}
