export interface CreateCbxRateQuoteResponseData {
	rateBps: number;
	cents: number;
	maturationDays: number;
	source: CreateCbxRateQuoteResponseDataSourceEnum;
	tierSlug?: string | null;
	boostName?: string | null;
	stakeBoostBps: number;
	clamped: boolean;
}
export enum CreateCbxRateQuoteResponseDataSourceEnum {
	Boost = 'boost',
	Tier = 'tier',
	Base = 'base'
}
export function CreateCbxRateQuoteResponseDataFromJSON(json: any): CreateCbxRateQuoteResponseData {
	return CreateCbxRateQuoteResponseDataFromJSONTyped(json, false);
}
export function CreateCbxRateQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRateQuoteResponseData {
	if (json == null) return json;
	return {
		'rateBps': json['rateBps'],
		'cents': json['cents'],
		'maturationDays': json['maturationDays'],
		'source': json['source'],
		'tierSlug': json['tierSlug'] ?? undefined,
		'boostName': json['boostName'] ?? undefined,
		'stakeBoostBps': json['stakeBoostBps'],
		'clamped': json['clamped'],
	};
}
export function CreateCbxRateQuoteResponseDataToJSON(value?: CreateCbxRateQuoteResponseData | null): any {
	if (value == null) return value;
	return {
		'rateBps': value.rateBps,
		'cents': value.cents,
		'maturationDays': value.maturationDays,
		'source': value.source,
		'tierSlug': value.tierSlug,
		'boostName': value.boostName,
		'stakeBoostBps': value.stakeBoostBps,
		'clamped': value.clamped,
	};
}
