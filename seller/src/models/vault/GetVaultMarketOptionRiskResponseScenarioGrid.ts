export interface GetVaultMarketOptionRiskResponseScenarioGrid {
	priceShift: number;
	volShift: number;
	pnlCents: number;
}
export function GetVaultMarketOptionRiskResponseScenarioGridFromJSON(json: any): GetVaultMarketOptionRiskResponseScenarioGrid {
	return GetVaultMarketOptionRiskResponseScenarioGridFromJSONTyped(json, false);
}
export function GetVaultMarketOptionRiskResponseScenarioGridFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionRiskResponseScenarioGrid {
	if (json == null) return json;
	return {
		'priceShift': json['priceShift'],
		'volShift': json['volShift'],
		'pnlCents': json['pnlCents'],
	};
}
export function GetVaultMarketOptionRiskResponseScenarioGridToJSON(value?: GetVaultMarketOptionRiskResponseScenarioGrid | null): any {
	if (value == null) return value;
	return {
		'priceShift': value.priceShift,
		'volShift': value.volShift,
		'pnlCents': value.pnlCents,
	};
}
