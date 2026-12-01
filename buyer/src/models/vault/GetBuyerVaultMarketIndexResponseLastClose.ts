export interface GetBuyerVaultMarketIndexResponseLastClose {
	day: string;
	value: number;
	status: string;
}
export function GetBuyerVaultMarketIndexResponseLastCloseFromJSON(json: any): GetBuyerVaultMarketIndexResponseLastClose {
	return GetBuyerVaultMarketIndexResponseLastCloseFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketIndexResponseLastCloseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketIndexResponseLastClose {
	if (json == null) return json;
	return {
		'day': json['day'],
		'value': json['value'],
		'status': json['status'],
	};
}
export function GetBuyerVaultMarketIndexResponseLastCloseToJSON(value?: GetBuyerVaultMarketIndexResponseLastClose | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'value': value.value,
		'status': value.status,
	};
}
