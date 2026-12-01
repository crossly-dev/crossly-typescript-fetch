export interface GetVaultMarketP2pDashboardResponseBorrowing {
	loans: number;
	owedCents: number;
	dailyInterestCents: number;
	called: number;
	searching: number;
}
export function GetVaultMarketP2pDashboardResponseBorrowingFromJSON(json: any): GetVaultMarketP2pDashboardResponseBorrowing {
	return GetVaultMarketP2pDashboardResponseBorrowingFromJSONTyped(json, false);
}
export function GetVaultMarketP2pDashboardResponseBorrowingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketP2pDashboardResponseBorrowing {
	if (json == null) return json;
	return {
		'loans': json['loans'],
		'owedCents': json['owedCents'],
		'dailyInterestCents': json['dailyInterestCents'],
		'called': json['called'],
		'searching': json['searching'],
	};
}
export function GetVaultMarketP2pDashboardResponseBorrowingToJSON(value?: GetVaultMarketP2pDashboardResponseBorrowing | null): any {
	if (value == null) return value;
	return {
		'loans': value.loans,
		'owedCents': value.owedCents,
		'dailyInterestCents': value.dailyInterestCents,
		'called': value.called,
		'searching': value.searching,
	};
}
