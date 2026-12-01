export interface GetBuyerPriceGuideResponseData {
	count: number;
	medianCents?: number | null;
	p25Cents?: number | null;
	p75Cents?: number | null;
	byMonth: Array<{ [key: string]: any; }>;
	recent: Array<{ [key: string]: any; }>;
}
export function GetBuyerPriceGuideResponseDataFromJSON(json: any): GetBuyerPriceGuideResponseData {
	return GetBuyerPriceGuideResponseDataFromJSONTyped(json, false);
}
export function GetBuyerPriceGuideResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPriceGuideResponseData {
	if (json == null) return json;
	return {
		'count': json['count'],
		'medianCents': json['medianCents'] ?? undefined,
		'p25Cents': json['p25Cents'] ?? undefined,
		'p75Cents': json['p75Cents'] ?? undefined,
		'byMonth': json['byMonth'],
		'recent': json['recent'],
	};
}
export function GetBuyerPriceGuideResponseDataToJSON(value?: GetBuyerPriceGuideResponseData | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'medianCents': value.medianCents,
		'p25Cents': value.p25Cents,
		'p75Cents': value.p75Cents,
		'byMonth': value.byMonth,
		'recent': value.recent,
	};
}
