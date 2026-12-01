export interface CreateWorldGrailMatchRequest {
	listingIds?: Array<string>;
	inventoryIds?: Array<string>;
	skuIds?: Array<string>;
}
export function CreateWorldGrailMatchRequestFromJSON(json: any): CreateWorldGrailMatchRequest {
	return CreateWorldGrailMatchRequestFromJSONTyped(json, false);
}
export function CreateWorldGrailMatchRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGrailMatchRequest {
	if (json == null) return json;
	return {
		'listingIds': json['listingIds'] ?? undefined,
		'inventoryIds': json['inventoryIds'] ?? undefined,
		'skuIds': json['skuIds'] ?? undefined,
	};
}
export function CreateWorldGrailMatchRequestToJSON(value?: CreateWorldGrailMatchRequest | null): any {
	if (value == null) return value;
	return {
		'listingIds': value.listingIds,
		'inventoryIds': value.inventoryIds,
		'skuIds': value.skuIds,
	};
}
