export interface GetActionLogFacetResponsePlatformCounts {
	platform: string;
	count: number;
}
export function GetActionLogFacetResponsePlatformCountsFromJSON(json: any): GetActionLogFacetResponsePlatformCounts {
	return GetActionLogFacetResponsePlatformCountsFromJSONTyped(json, false);
}
export function GetActionLogFacetResponsePlatformCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetActionLogFacetResponsePlatformCounts {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'count': json['count'],
	};
}
export function GetActionLogFacetResponsePlatformCountsToJSON(value?: GetActionLogFacetResponsePlatformCounts | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'count': value.count,
	};
}
