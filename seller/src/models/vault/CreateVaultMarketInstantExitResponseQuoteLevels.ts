export interface CreateVaultMarketInstantExitResponseQuoteLevels {
	priceCents: number;
	units: number;
	dealer: boolean;
}
export function CreateVaultMarketInstantExitResponseQuoteLevelsFromJSON(json: any): CreateVaultMarketInstantExitResponseQuoteLevels {
	return CreateVaultMarketInstantExitResponseQuoteLevelsFromJSONTyped(json, false);
}
export function CreateVaultMarketInstantExitResponseQuoteLevelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketInstantExitResponseQuoteLevels {
	if (json == null) return json;
	return {
		'priceCents': json['priceCents'],
		'units': json['units'],
		'dealer': json['dealer'],
	};
}
export function CreateVaultMarketInstantExitResponseQuoteLevelsToJSON(value?: CreateVaultMarketInstantExitResponseQuoteLevels | null): any {
	if (value == null) return value;
	return {
		'priceCents': value.priceCents,
		'units': value.units,
		'dealer': value.dealer,
	};
}
