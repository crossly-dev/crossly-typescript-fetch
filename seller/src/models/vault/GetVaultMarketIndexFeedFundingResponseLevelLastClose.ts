export interface GetVaultMarketIndexFeedFundingResponseLevelLastClose {
	day: string;
	value: number;
}
export function GetVaultMarketIndexFeedFundingResponseLevelLastCloseFromJSON(json: any): GetVaultMarketIndexFeedFundingResponseLevelLastClose {
	return GetVaultMarketIndexFeedFundingResponseLevelLastCloseFromJSONTyped(json, false);
}
export function GetVaultMarketIndexFeedFundingResponseLevelLastCloseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexFeedFundingResponseLevelLastClose {
	if (json == null) return json;
	return {
		'day': json['day'],
		'value': json['value'],
	};
}
export function GetVaultMarketIndexFeedFundingResponseLevelLastCloseToJSON(value?: GetVaultMarketIndexFeedFundingResponseLevelLastClose | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'value': value.value,
	};
}
