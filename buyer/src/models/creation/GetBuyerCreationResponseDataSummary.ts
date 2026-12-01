export interface GetBuyerCreationResponseDataSummary {
	average?: number | null;
	count: number;
	breakdown: Array<number>;
}
export function GetBuyerCreationResponseDataSummaryFromJSON(json: any): GetBuyerCreationResponseDataSummary {
	return GetBuyerCreationResponseDataSummaryFromJSONTyped(json, false);
}
export function GetBuyerCreationResponseDataSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreationResponseDataSummary {
	if (json == null) return json;
	return {
		'average': json['average'] ?? undefined,
		'count': json['count'],
		'breakdown': json['breakdown'],
	};
}
export function GetBuyerCreationResponseDataSummaryToJSON(value?: GetBuyerCreationResponseDataSummary | null): any {
	if (value == null) return value;
	return {
		'average': value.average,
		'count': value.count,
		'breakdown': value.breakdown,
	};
}
