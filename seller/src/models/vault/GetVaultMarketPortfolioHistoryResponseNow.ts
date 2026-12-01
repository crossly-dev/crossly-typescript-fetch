import { GetVaultMarketPortfolioHistoryResponseNowMarks, GetVaultMarketPortfolioHistoryResponseNowMarksFromJSON, GetVaultMarketPortfolioHistoryResponseNowMarksToJSON } from './GetVaultMarketPortfolioHistoryResponseNowMarks.ts';
export interface GetVaultMarketPortfolioHistoryResponseNow {
	at: string;
	marks: GetVaultMarketPortfolioHistoryResponseNowMarks;
	vaultCents: number;
	onLoanCents: number;
	positionsCents: number;
	totalCents: number;
	units: number;
	unitsOnLoan: number;
}
export function GetVaultMarketPortfolioHistoryResponseNowFromJSON(json: any): GetVaultMarketPortfolioHistoryResponseNow {
	return GetVaultMarketPortfolioHistoryResponseNowFromJSONTyped(json, false);
}
export function GetVaultMarketPortfolioHistoryResponseNowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPortfolioHistoryResponseNow {
	if (json == null) return json;
	return {
		'at': json['at'],
		'marks': GetVaultMarketPortfolioHistoryResponseNowMarksFromJSON(json['marks']),
		'vaultCents': json['vaultCents'],
		'onLoanCents': json['onLoanCents'],
		'positionsCents': json['positionsCents'],
		'totalCents': json['totalCents'],
		'units': json['units'],
		'unitsOnLoan': json['unitsOnLoan'],
	};
}
export function GetVaultMarketPortfolioHistoryResponseNowToJSON(value?: GetVaultMarketPortfolioHistoryResponseNow | null): any {
	if (value == null) return value;
	return {
		'at': value.at,
		'marks': GetVaultMarketPortfolioHistoryResponseNowMarksToJSON(value.marks),
		'vaultCents': value.vaultCents,
		'onLoanCents': value.onLoanCents,
		'positionsCents': value.positionsCents,
		'totalCents': value.totalCents,
		'units': value.units,
		'unitsOnLoan': value.unitsOnLoan,
	};
}
