export interface GetVaultMarketStatementByMonthResponseOneOf1SummaryBought {
	count: number;
	cents: number;
}
export function GetVaultMarketStatementByMonthResponseOneOf1SummaryBoughtFromJSON(json: any): GetVaultMarketStatementByMonthResponseOneOf1SummaryBought {
	return GetVaultMarketStatementByMonthResponseOneOf1SummaryBoughtFromJSONTyped(json, false);
}
export function GetVaultMarketStatementByMonthResponseOneOf1SummaryBoughtFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketStatementByMonthResponseOneOf1SummaryBought {
	if (json == null) return json;
	return {
		'count': json['count'],
		'cents': json['cents'],
	};
}
export function GetVaultMarketStatementByMonthResponseOneOf1SummaryBoughtToJSON(value?: GetVaultMarketStatementByMonthResponseOneOf1SummaryBought | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'cents': value.cents,
	};
}
