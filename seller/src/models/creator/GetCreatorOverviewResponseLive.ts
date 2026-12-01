export interface GetCreatorOverviewResponseLive {
	total: number;
	byKind: { [key: string]: any; };
}
export function GetCreatorOverviewResponseLiveFromJSON(json: any): GetCreatorOverviewResponseLive {
	return GetCreatorOverviewResponseLiveFromJSONTyped(json, false);
}
export function GetCreatorOverviewResponseLiveFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorOverviewResponseLive {
	if (json == null) return json;
	return {
		'total': json['total'],
		'byKind': json['byKind'],
	};
}
export function GetCreatorOverviewResponseLiveToJSON(value?: GetCreatorOverviewResponseLive | null): any {
	if (value == null) return value;
	return {
		'total': value.total,
		'byKind': value.byKind,
	};
}
