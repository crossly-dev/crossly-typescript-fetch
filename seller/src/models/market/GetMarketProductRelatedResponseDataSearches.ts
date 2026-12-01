export interface GetMarketProductRelatedResponseDataSearches {
	label: string;
	path: string;
}
export function GetMarketProductRelatedResponseDataSearchesFromJSON(json: any): GetMarketProductRelatedResponseDataSearches {
	return GetMarketProductRelatedResponseDataSearchesFromJSONTyped(json, false);
}
export function GetMarketProductRelatedResponseDataSearchesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductRelatedResponseDataSearches {
	if (json == null) return json;
	return {
		'label': json['label'],
		'path': json['path'],
	};
}
export function GetMarketProductRelatedResponseDataSearchesToJSON(value?: GetMarketProductRelatedResponseDataSearches | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'path': value.path,
	};
}
