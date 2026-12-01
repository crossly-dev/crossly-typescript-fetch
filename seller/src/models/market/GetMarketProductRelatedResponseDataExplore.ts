export interface GetMarketProductRelatedResponseDataExplore {
	heading: string;
	links: Array<{ [key: string]: any; }>;
}
export function GetMarketProductRelatedResponseDataExploreFromJSON(json: any): GetMarketProductRelatedResponseDataExplore {
	return GetMarketProductRelatedResponseDataExploreFromJSONTyped(json, false);
}
export function GetMarketProductRelatedResponseDataExploreFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductRelatedResponseDataExplore {
	if (json == null) return json;
	return {
		'heading': json['heading'],
		'links': json['links'],
	};
}
export function GetMarketProductRelatedResponseDataExploreToJSON(value?: GetMarketProductRelatedResponseDataExplore | null): any {
	if (value == null) return value;
	return {
		'heading': value.heading,
		'links': value.links,
	};
}
