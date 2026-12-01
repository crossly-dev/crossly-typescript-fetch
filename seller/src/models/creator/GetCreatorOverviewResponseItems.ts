export interface GetCreatorOverviewResponseItems {
	total: number;
}
export function GetCreatorOverviewResponseItemsFromJSON(json: any): GetCreatorOverviewResponseItems {
	return GetCreatorOverviewResponseItemsFromJSONTyped(json, false);
}
export function GetCreatorOverviewResponseItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorOverviewResponseItems {
	if (json == null) return json;
	return {
		'total': json['total'],
	};
}
export function GetCreatorOverviewResponseItemsToJSON(value?: GetCreatorOverviewResponseItems | null): any {
	if (value == null) return value;
	return {
		'total': value.total,
	};
}
