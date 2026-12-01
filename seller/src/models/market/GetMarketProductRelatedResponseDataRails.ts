export interface GetMarketProductRelatedResponseDataRails {
	key: GetMarketProductRelatedResponseDataRailsKeyEnum;
	heading: string;
	/** The directory page the rail is a preview of, or null (co-views have none). */
	seeAllPath?: string | null;
	items: Array<{ [key: string]: any; }>;
}
export enum GetMarketProductRelatedResponseDataRailsKeyEnum {
	Brand = 'brand',
	Category = 'category',
	Similar = 'similar',
	AlsoViewed = 'also_viewed',
	LooksLike = 'looks_like'
}
export function GetMarketProductRelatedResponseDataRailsFromJSON(json: any): GetMarketProductRelatedResponseDataRails {
	return GetMarketProductRelatedResponseDataRailsFromJSONTyped(json, false);
}
export function GetMarketProductRelatedResponseDataRailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductRelatedResponseDataRails {
	if (json == null) return json;
	return {
		'key': json['key'],
		'heading': json['heading'],
		'seeAllPath': json['seeAllPath'] ?? undefined,
		'items': json['items'],
	};
}
export function GetMarketProductRelatedResponseDataRailsToJSON(value?: GetMarketProductRelatedResponseDataRails | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'heading': value.heading,
		'seeAllPath': value.seeAllPath,
		'items': value.items,
	};
}
