export interface GetBuyerVaultMarketOptionAnalyticResponseIvHistory {
	day: string;
	iv: number;
}
export function GetBuyerVaultMarketOptionAnalyticResponseIvHistoryFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseIvHistory {
	return GetBuyerVaultMarketOptionAnalyticResponseIvHistoryFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionAnalyticResponseIvHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseIvHistory {
	if (json == null) return json;
	return {
		'day': json['day'],
		'iv': json['iv'],
	};
}
export function GetBuyerVaultMarketOptionAnalyticResponseIvHistoryToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseIvHistory | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'iv': value.iv,
	};
}
