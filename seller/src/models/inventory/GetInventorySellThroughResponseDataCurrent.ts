export interface GetInventorySellThroughResponseDataCurrent {
	rate?: number | null;
	cohortSize: number;
	cohortSold: number;
	/** Days the cohort was given to sell (the maturity it is measured at). */
	maturityDays: number;
	/** True when no item in the window is mature yet. */
	tooYoungToJudge: boolean;
	n: number;
	immature: number;
}
export function GetInventorySellThroughResponseDataCurrentFromJSON(json: any): GetInventorySellThroughResponseDataCurrent {
	return GetInventorySellThroughResponseDataCurrentFromJSONTyped(json, false);
}
export function GetInventorySellThroughResponseDataCurrentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventorySellThroughResponseDataCurrent {
	if (json == null) return json;
	return {
		'rate': json['rate'] ?? undefined,
		'cohortSize': json['cohortSize'],
		'cohortSold': json['cohortSold'],
		'maturityDays': json['maturityDays'],
		'tooYoungToJudge': json['tooYoungToJudge'],
		'n': json['n'],
		'immature': json['immature'],
	};
}
export function GetInventorySellThroughResponseDataCurrentToJSON(value?: GetInventorySellThroughResponseDataCurrent | null): any {
	if (value == null) return value;
	return {
		'rate': value.rate,
		'cohortSize': value.cohortSize,
		'cohortSold': value.cohortSold,
		'maturityDays': value.maturityDays,
		'tooYoungToJudge': value.tooYoungToJudge,
		'n': value.n,
		'immature': value.immature,
	};
}
