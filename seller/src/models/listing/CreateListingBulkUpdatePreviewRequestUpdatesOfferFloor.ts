/** The auto-decline floor on those marketplaces: `set` dollars (null clears), or `percentOfPrice` of the price. */
export interface CreateListingBulkUpdatePreviewRequestUpdatesOfferFloor {
	set?: number | null;
	percentOfPrice?: number;
}
export function CreateListingBulkUpdatePreviewRequestUpdatesOfferFloorFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesOfferFloor {
	return CreateListingBulkUpdatePreviewRequestUpdatesOfferFloorFromJSONTyped(json, false);
}
export function CreateListingBulkUpdatePreviewRequestUpdatesOfferFloorFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesOfferFloor {
	if (json == null) return json;
	return {
		'set': json['set'] ?? undefined,
		'percentOfPrice': json['percentOfPrice'] ?? undefined,
	};
}
export function CreateListingBulkUpdatePreviewRequestUpdatesOfferFloorToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesOfferFloor | null): any {
	if (value == null) return value;
	return {
		'set': value.set,
		'percentOfPrice': value.percentOfPrice,
	};
}
