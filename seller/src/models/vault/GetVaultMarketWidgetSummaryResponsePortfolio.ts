export interface GetVaultMarketWidgetSummaryResponsePortfolio {
	valueCents: number;
	costCents: number;
	pnlCents: number;
	units: number;
	unitsOnLoan: number;
	/** The move in value since the previous day's marks, over units marked on both days; null when none were. */
	change24hCents?: number | null;
	change24hBps?: number | null;
	/** Share of the value resting on reliable (A/B) marks, in bps; null when nothing is marked. */
	reliableShareBps?: number | null;
}
export function GetVaultMarketWidgetSummaryResponsePortfolioFromJSON(json: any): GetVaultMarketWidgetSummaryResponsePortfolio {
	return GetVaultMarketWidgetSummaryResponsePortfolioFromJSONTyped(json, false);
}
export function GetVaultMarketWidgetSummaryResponsePortfolioFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWidgetSummaryResponsePortfolio {
	if (json == null) return json;
	return {
		'valueCents': json['valueCents'],
		'costCents': json['costCents'],
		'pnlCents': json['pnlCents'],
		'units': json['units'],
		'unitsOnLoan': json['unitsOnLoan'],
		'change24hCents': json['change24hCents'] ?? undefined,
		'change24hBps': json['change24hBps'] ?? undefined,
		'reliableShareBps': json['reliableShareBps'] ?? undefined,
	};
}
export function GetVaultMarketWidgetSummaryResponsePortfolioToJSON(value?: GetVaultMarketWidgetSummaryResponsePortfolio | null): any {
	if (value == null) return value;
	return {
		'valueCents': value.valueCents,
		'costCents': value.costCents,
		'pnlCents': value.pnlCents,
		'units': value.units,
		'unitsOnLoan': value.unitsOnLoan,
		'change24hCents': value.change24hCents,
		'change24hBps': value.change24hBps,
		'reliableShareBps': value.reliableShareBps,
	};
}
