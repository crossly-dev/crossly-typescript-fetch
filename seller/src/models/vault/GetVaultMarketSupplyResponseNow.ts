export interface GetVaultMarketSupplyResponseNow {
	vaultUnits: number;
	authenticatedUnits: number;
}
export function GetVaultMarketSupplyResponseNowFromJSON(json: any): GetVaultMarketSupplyResponseNow {
	return GetVaultMarketSupplyResponseNowFromJSONTyped(json, false);
}
export function GetVaultMarketSupplyResponseNowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyResponseNow {
	if (json == null) return json;
	return {
		'vaultUnits': json['vaultUnits'],
		'authenticatedUnits': json['authenticatedUnits'],
	};
}
export function GetVaultMarketSupplyResponseNowToJSON(value?: GetVaultMarketSupplyResponseNow | null): any {
	if (value == null) return value;
	return {
		'vaultUnits': value.vaultUnits,
		'authenticatedUnits': value.authenticatedUnits,
	};
}
