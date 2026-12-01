export interface GetVaultMarketOptionRiskResponseScenarioRanges {
	priceShift: Array<number>;
	volShift: Array<number>;
	maxDaysForward: number;
}
export function GetVaultMarketOptionRiskResponseScenarioRangesFromJSON(json: any): GetVaultMarketOptionRiskResponseScenarioRanges {
	return GetVaultMarketOptionRiskResponseScenarioRangesFromJSONTyped(json, false);
}
export function GetVaultMarketOptionRiskResponseScenarioRangesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionRiskResponseScenarioRanges {
	if (json == null) return json;
	return {
		'priceShift': json['priceShift'],
		'volShift': json['volShift'],
		'maxDaysForward': json['maxDaysForward'],
	};
}
export function GetVaultMarketOptionRiskResponseScenarioRangesToJSON(value?: GetVaultMarketOptionRiskResponseScenarioRanges | null): any {
	if (value == null) return value;
	return {
		'priceShift': value.priceShift,
		'volShift': value.volShift,
		'maxDaysForward': value.maxDaysForward,
	};
}
