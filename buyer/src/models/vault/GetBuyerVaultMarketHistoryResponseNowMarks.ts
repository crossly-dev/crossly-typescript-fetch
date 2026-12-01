export interface GetBuyerVaultMarketHistoryResponseNowMarks {
	reliableCents: number;
	indicativeCents: number;
	unmarkedUnits: number;
}
export function GetBuyerVaultMarketHistoryResponseNowMarksFromJSON(json: any): GetBuyerVaultMarketHistoryResponseNowMarks {
	return GetBuyerVaultMarketHistoryResponseNowMarksFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketHistoryResponseNowMarksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketHistoryResponseNowMarks {
	if (json == null) return json;
	return {
		'reliableCents': json['reliableCents'],
		'indicativeCents': json['indicativeCents'],
		'unmarkedUnits': json['unmarkedUnits'],
	};
}
export function GetBuyerVaultMarketHistoryResponseNowMarksToJSON(value?: GetBuyerVaultMarketHistoryResponseNowMarks | null): any {
	if (value == null) return value;
	return {
		'reliableCents': value.reliableCents,
		'indicativeCents': value.indicativeCents,
		'unmarkedUnits': value.unmarkedUnits,
	};
}
