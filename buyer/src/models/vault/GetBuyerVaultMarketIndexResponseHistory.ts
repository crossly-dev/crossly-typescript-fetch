export interface GetBuyerVaultMarketIndexResponseHistory {
	day: string;
	value: number;
	constituents: number;
	status: string;
}
export function GetBuyerVaultMarketIndexResponseHistoryFromJSON(json: any): GetBuyerVaultMarketIndexResponseHistory {
	return GetBuyerVaultMarketIndexResponseHistoryFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketIndexResponseHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketIndexResponseHistory {
	if (json == null) return json;
	return {
		'day': json['day'],
		'value': json['value'],
		'constituents': json['constituents'],
		'status': json['status'],
	};
}
export function GetBuyerVaultMarketIndexResponseHistoryToJSON(value?: GetBuyerVaultMarketIndexResponseHistory | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'value': value.value,
		'constituents': value.constituents,
		'status': value.status,
	};
}
