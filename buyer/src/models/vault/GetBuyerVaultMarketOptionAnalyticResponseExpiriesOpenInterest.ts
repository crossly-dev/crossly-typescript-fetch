export interface GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterest {
	callMilli: number;
	putMilli: number;
}
export function GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterestFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterest {
	return GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterestFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterestFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterest {
	if (json == null) return json;
	return {
		'callMilli': json['callMilli'],
		'putMilli': json['putMilli'],
	};
}
export function GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterestToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterest | null): any {
	if (value == null) return value;
	return {
		'callMilli': value.callMilli,
		'putMilli': value.putMilli,
	};
}
