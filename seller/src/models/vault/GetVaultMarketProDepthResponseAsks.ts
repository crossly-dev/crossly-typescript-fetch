export interface GetVaultMarketProDepthResponseAsks {
	vaultUnits: number;
	priceCents: number;
	units: number;
}
export function GetVaultMarketProDepthResponseAsksFromJSON(json: any): GetVaultMarketProDepthResponseAsks {
	return GetVaultMarketProDepthResponseAsksFromJSONTyped(json, false);
}
export function GetVaultMarketProDepthResponseAsksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProDepthResponseAsks {
	if (json == null) return json;
	return {
		'vaultUnits': json['vaultUnits'],
		'priceCents': json['priceCents'],
		'units': json['units'],
	};
}
export function GetVaultMarketProDepthResponseAsksToJSON(value?: GetVaultMarketProDepthResponseAsks | null): any {
	if (value == null) return value;
	return {
		'vaultUnits': value.vaultUnits,
		'priceCents': value.priceCents,
		'units': value.units,
	};
}
