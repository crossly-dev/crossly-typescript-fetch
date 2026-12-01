export interface GetProfileInsightResponseDataTopRefs {
	ref: string;
	views: number;
	shares: number;
	unfurls: number;
}
export function GetProfileInsightResponseDataTopRefsFromJSON(json: any): GetProfileInsightResponseDataTopRefs {
	return GetProfileInsightResponseDataTopRefsFromJSONTyped(json, false);
}
export function GetProfileInsightResponseDataTopRefsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileInsightResponseDataTopRefs {
	if (json == null) return json;
	return {
		'ref': json['ref'],
		'views': json['views'],
		'shares': json['shares'],
		'unfurls': json['unfurls'],
	};
}
export function GetProfileInsightResponseDataTopRefsToJSON(value?: GetProfileInsightResponseDataTopRefs | null): any {
	if (value == null) return value;
	return {
		'ref': value.ref,
		'views': value.views,
		'shares': value.shares,
		'unfurls': value.unfurls,
	};
}
