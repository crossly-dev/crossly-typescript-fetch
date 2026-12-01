export interface GetBuyerVaultMarketOptionRiskResponseScenarioRanges {
	priceShift: Array<number>;
	volShift: Array<number>;
	maxDaysForward: number;
}
export function GetBuyerVaultMarketOptionRiskResponseScenarioRangesFromJSON(json: any): GetBuyerVaultMarketOptionRiskResponseScenarioRanges {
	return GetBuyerVaultMarketOptionRiskResponseScenarioRangesFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionRiskResponseScenarioRangesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionRiskResponseScenarioRanges {
	if (json == null) return json;
	return {
		'priceShift': json['priceShift'],
		'volShift': json['volShift'],
		'maxDaysForward': json['maxDaysForward'],
	};
}
export function GetBuyerVaultMarketOptionRiskResponseScenarioRangesToJSON(value?: GetBuyerVaultMarketOptionRiskResponseScenarioRanges | null): any {
	if (value == null) return value;
	return {
		'priceShift': value.priceShift,
		'volShift': value.volShift,
		'maxDaysForward': value.maxDaysForward,
	};
}
