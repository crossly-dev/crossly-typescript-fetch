export interface GetBuyerVaultMarketIndexResponseNow {
	day: string;
	value?: number | null;
}
export function GetBuyerVaultMarketIndexResponseNowFromJSON(json: any): GetBuyerVaultMarketIndexResponseNow {
	return GetBuyerVaultMarketIndexResponseNowFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketIndexResponseNowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketIndexResponseNow {
	if (json == null) return json;
	return {
		'day': json['day'],
		'value': json['value'] ?? undefined,
	};
}
export function GetBuyerVaultMarketIndexResponseNowToJSON(value?: GetBuyerVaultMarketIndexResponseNow | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'value': value.value,
	};
}
