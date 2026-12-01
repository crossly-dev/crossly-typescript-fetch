export interface GetVaultMarketP2pLoanResponseOwed {
	principalCents: number;
	interestCents: number;
	totalCents: number;
}
export function GetVaultMarketP2pLoanResponseOwedFromJSON(json: any): GetVaultMarketP2pLoanResponseOwed {
	return GetVaultMarketP2pLoanResponseOwedFromJSONTyped(json, false);
}
export function GetVaultMarketP2pLoanResponseOwedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketP2pLoanResponseOwed {
	if (json == null) return json;
	return {
		'principalCents': json['principalCents'],
		'interestCents': json['interestCents'],
		'totalCents': json['totalCents'],
	};
}
export function GetVaultMarketP2pLoanResponseOwedToJSON(value?: GetVaultMarketP2pLoanResponseOwed | null): any {
	if (value == null) return value;
	return {
		'principalCents': value.principalCents,
		'interestCents': value.interestCents,
		'totalCents': value.totalCents,
	};
}
