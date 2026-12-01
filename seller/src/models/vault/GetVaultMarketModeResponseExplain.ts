export interface GetVaultMarketModeResponseExplain {
	pro: string;
	simple: string;
}
export function GetVaultMarketModeResponseExplainFromJSON(json: any): GetVaultMarketModeResponseExplain {
	return GetVaultMarketModeResponseExplainFromJSONTyped(json, false);
}
export function GetVaultMarketModeResponseExplainFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketModeResponseExplain {
	if (json == null) return json;
	return {
		'pro': json['pro'],
		'simple': json['simple'],
	};
}
export function GetVaultMarketModeResponseExplainToJSON(value?: GetVaultMarketModeResponseExplain | null): any {
	if (value == null) return value;
	return {
		'pro': value.pro,
		'simple': value.simple,
	};
}
