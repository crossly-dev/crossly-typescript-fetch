export interface CreateListingMergeResponse {
	winnerId: string;
	merged: number;
	movedPlatforms: Array<string>;
	/** Inventory items after the merge (for a stock reconcile). */
	inventoryItemIds: Array<string>;
}
export function CreateListingMergeResponseFromJSON(json: any): CreateListingMergeResponse {
	return CreateListingMergeResponseFromJSONTyped(json, false);
}
export function CreateListingMergeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingMergeResponse {
	if (json == null) return json;
	return {
		'winnerId': json['winnerId'],
		'merged': json['merged'],
		'movedPlatforms': json['movedPlatforms'],
		'inventoryItemIds': json['inventoryItemIds'],
	};
}
export function CreateListingMergeResponseToJSON(value?: CreateListingMergeResponse | null): any {
	if (value == null) return value;
	return {
		'winnerId': value.winnerId,
		'merged': value.merged,
		'movedPlatforms': value.movedPlatforms,
		'inventoryItemIds': value.inventoryItemIds,
	};
}
