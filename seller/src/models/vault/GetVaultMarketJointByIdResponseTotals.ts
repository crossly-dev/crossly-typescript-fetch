export interface GetVaultMarketJointByIdResponseTotals {
	units: number;
	valueCents: number;
	unpriced: number;
}
export function GetVaultMarketJointByIdResponseTotalsFromJSON(json: any): GetVaultMarketJointByIdResponseTotals {
	return GetVaultMarketJointByIdResponseTotalsFromJSONTyped(json, false);
}
export function GetVaultMarketJointByIdResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointByIdResponseTotals {
	if (json == null) return json;
	return {
		'units': json['units'],
		'valueCents': json['valueCents'],
		'unpriced': json['unpriced'],
	};
}
export function GetVaultMarketJointByIdResponseTotalsToJSON(value?: GetVaultMarketJointByIdResponseTotals | null): any {
	if (value == null) return value;
	return {
		'units': value.units,
		'valueCents': value.valueCents,
		'unpriced': value.unpriced,
	};
}
