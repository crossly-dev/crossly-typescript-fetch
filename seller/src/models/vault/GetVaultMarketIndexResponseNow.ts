export interface GetVaultMarketIndexResponseNow {
	day: string;
	value?: number | null;
}
export function GetVaultMarketIndexResponseNowFromJSON(json: any): GetVaultMarketIndexResponseNow {
	return GetVaultMarketIndexResponseNowFromJSONTyped(json, false);
}
export function GetVaultMarketIndexResponseNowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexResponseNow {
	if (json == null) return json;
	return {
		'day': json['day'],
		'value': json['value'] ?? undefined,
	};
}
export function GetVaultMarketIndexResponseNowToJSON(value?: GetVaultMarketIndexResponseNow | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'value': value.value,
	};
}
